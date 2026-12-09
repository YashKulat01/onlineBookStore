package com.book_next.controllers;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.book_next.entities.Order;
import com.book_next.entities.Payment;
import com.book_next.entities.User;
import com.book_next.enums.OrderStatus;
import com.book_next.enums.PaymentStatus;
import com.book_next.repositories.OrderRepository;
import com.book_next.repositories.PaymentRepository;
import com.book_next.services.CartService;
import com.book_next.services.RazorpayService;
import com.razorpay.RazorpayException;

@RestController
@RequestMapping("/razorpay")
public class RazorpayController {

	@Autowired
	private RazorpayService razorpayService;

	@Autowired
	private OrderRepository orderRepository;

	@Autowired
	private PaymentRepository paymentRepository;

	@Autowired
	private CartService cartService;

	@Value("${Razorpay.key}")
	private String razorpayKey;

	@PostMapping("/create/{orderId}")
	public ResponseEntity<Map<String, Object>> createOrder(@PathVariable Integer orderId,
			@AuthenticationPrincipal User currentUser) {
		Order order = findOwnedOrder(orderId, currentUser);
		if (order.getOrderStatus() != OrderStatus.PENDING_PAYMENT
				|| order.getOrderItems() == null || order.getOrderItems().isEmpty()) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "This order is not awaiting payment.");
		}

		double amount = order.getTotalAmount() == null ? 0 : order.getTotalAmount();
		if (!Double.isFinite(amount) || amount <= 0 || amount > Integer.MAX_VALUE / 100.0) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The order amount is invalid.");
		}

		Payment payment = paymentRepository.findByOrderId(orderId).orElse(null);
		if (payment != null && payment.getPaymentStatus() == PaymentStatus.SUCCESS) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "This order has already been paid.");
		}
		if (payment != null && payment.getPaymentStatus() == PaymentStatus.PENDING
				&& payment.getRazorpayOrderId() != null) {
			if (payment.getAmount() == null || Double.compare(payment.getAmount(), amount) != 0) {
				throw new ResponseStatusException(HttpStatus.CONFLICT, "The order amount changed. Please recreate the order.");
			}
			return ResponseEntity.ok(paymentDetails(payment.getRazorpayOrderId(),
					Math.round(amount * 100), razorpayKey));
		}

		try {
			com.razorpay.Order gatewayOrder = razorpayService.createOrder(amount);
			if (payment == null) {
				payment = new Payment();
				payment.setOrder(order);
			}
			payment.setAmount(amount);
			payment.setMethod("RAZORPAY");
			payment.setPaymentStatus(PaymentStatus.PENDING);
			payment.setRazorpayOrderId(gatewayOrder.get("id"));
			payment.setRazorpayPaymentId(null);
			payment.setPaymentDate(null);
			paymentRepository.save(payment);
			return ResponseEntity.ok(paymentDetails(gatewayOrder.get("id"),
					gatewayOrder.get("amount"), razorpayKey));
		} catch (RazorpayException gatewayError) {
			throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
					"Could not create a payment session with the gateway.", gatewayError);
		}
	}

	@PostMapping("/verify")
	@Transactional
	public ResponseEntity<Map<String, String>> verifyPayment(@RequestBody Map<String, String> payload,
			@AuthenticationPrincipal User currentUser) {
		String paymentId = requiredValue(payload, "paymentId");
		String gatewayOrderId = requiredValue(payload, "orderId");
		String signature = requiredValue(payload, "signature");
		Integer internalOrderId = parseOrderId(requiredValue(payload, "internalOrderId"));
		Payment payment = paymentRepository.findByOrderId(internalOrderId)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Payment was not found."));
		Order order = payment.getOrder();
		ensureOwnedOrder(order, currentUser);

		if (payment.getPaymentStatus() == PaymentStatus.SUCCESS) {
			if (Objects.equals(payment.getRazorpayPaymentId(), paymentId)
					&& Objects.equals(payment.getRazorpayOrderId(), gatewayOrderId)) {
				if (order.getOrderStatus() == OrderStatus.PENDING_PAYMENT) {
					order.setOrderStatus(OrderStatus.PLACED);
					orderRepository.save(order);
				} else if (order.getOrderStatus() == OrderStatus.CANCELLED) {
					throw new ResponseStatusException(HttpStatus.CONFLICT, "This order was cancelled.");
				}
				return ResponseEntity.ok(message("Payment verified."));
			}
			throw new ResponseStatusException(HttpStatus.CONFLICT, "This order has already been paid.");
		}
		if (payment.getPaymentStatus() != PaymentStatus.PENDING
				|| order.getOrderStatus() != OrderStatus.PENDING_PAYMENT
				|| !Objects.equals(payment.getRazorpayOrderId(), gatewayOrderId)) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Payment details do not match this order.");
		}

		final boolean valid;
		try {
			valid = razorpayService.verifyPayment(paymentId, gatewayOrderId, signature);
		} catch (RazorpayException verificationError) {
			throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
					"Could not verify the payment with the gateway.", verificationError);
		}
		if (!valid) {
			markPaymentFailedAndCancelOrder(payment, order);
			return ResponseEntity.badRequest().body(message("Payment verification failed."));
		}

		payment.setPaymentStatus(PaymentStatus.SUCCESS);
		payment.setRazorpayPaymentId(paymentId);
		payment.setPaymentDate(LocalDateTime.now());
		paymentRepository.save(payment);
		order.setOrderStatus(OrderStatus.PLACED);
		orderRepository.save(order);
		cartService.clearCart(currentUser.getId());
		return ResponseEntity.ok(message("Payment verified."));
	}

	@PostMapping("/fail")
	public ResponseEntity<Map<String, String>> markPaymentFailed(@RequestBody Map<String, String> payload,
			@AuthenticationPrincipal User currentUser) {
		Integer internalOrderId = parseOrderId(requiredValue(payload, "internalOrderId"));
		Order order = findOwnedOrder(internalOrderId, currentUser);
		Payment payment = paymentRepository.findByOrderId(internalOrderId).orElse(null);

		if (payment != null && payment.getPaymentStatus() == PaymentStatus.SUCCESS) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "A successful payment cannot be marked as failed.");
		}
		if (order.getOrderStatus() == OrderStatus.CANCELLED) {
			return ResponseEntity.ok(message("Order is already cancelled."));
		}
		if (order.getOrderStatus() != OrderStatus.PENDING_PAYMENT) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "This order is not awaiting payment.");
		}
		markPaymentFailedAndCancelOrder(payment, order);
		return ResponseEntity.ok(message("Payment failed and order cancelled."));
	}

	private Order findOwnedOrder(Integer orderId, User currentUser) {
		Order order = orderRepository.findById(orderId)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order was not found."));
		ensureOwnedOrder(order, currentUser);
		return order;
	}

	private void ensureOwnedOrder(Order order, User currentUser) {
		if (currentUser == null || order == null || order.getUser() == null
				|| !Objects.equals(order.getUser().getId(), currentUser.getId())) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only manage payments for your own orders.");
		}
	}

	private String requiredValue(Map<String, String> payload, String key) {
		String value = payload == null ? null : payload.get(key);
		if (value == null || value.isBlank()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, key + " is required.");
		}
		return value;
	}

	private Integer parseOrderId(String value) {
		try {
			return Integer.valueOf(value);
		} catch (NumberFormatException invalidId) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Order ID is invalid.", invalidId);
		}
	}

	private void markPaymentFailedAndCancelOrder(Payment payment, Order order) {
		if (payment != null) {
			payment.setPaymentStatus(PaymentStatus.FAILED);
			paymentRepository.save(payment);
		}
		order.setOrderStatus(OrderStatus.CANCELLED);
		orderRepository.save(order);
	}

	private Map<String, Object> paymentDetails(String gatewayOrderId, Object amount, String key) {
		Map<String, Object> response = new HashMap<>();
		response.put("id", gatewayOrderId);
		response.put("amount", amount);
		response.put("currency", "INR");
		response.put("key", key);
		return response;
	}

	private Map<String, String> message(String value) {
		Map<String, String> response = new HashMap<>();
		response.put("message", value);
		return response;
	}
}
