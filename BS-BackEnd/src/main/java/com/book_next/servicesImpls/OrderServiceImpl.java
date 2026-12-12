package com.book_next.servicesImpls;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.stereotype.Service;

import com.book_next.dtos.OrderDTO;
import com.book_next.dtos.OrderItemsDTO;
import com.book_next.entities.Cart;
import com.book_next.entities.CartItems;
import com.book_next.entities.Order;
import com.book_next.entities.OrderItems;
import com.book_next.entities.User;
import com.book_next.enums.OrderStatus;
import com.book_next.exceptions.NotFoundException;
import com.book_next.repositories.CartRepository;
import com.book_next.repositories.OrderRepository;
import com.book_next.repositories.UserRepository;
import com.book_next.services.OrderService;

@Service
public class OrderServiceImpl implements OrderService{

	@Autowired
	private UserRepository userRepository;
	
	@Autowired
	private CartRepository cartRepository;
	
	@Autowired
	private OrderRepository orderRepository;
	
	@Autowired
	private ModelMapper modelMapper;

	@Override
	public OrderDTO placeOrder(Integer userId) {

		User user = userRepository.findById(userId).orElseThrow(() -> new NotFoundException("User not found !!!"));
		Order pendingOrder = orderRepository
				.findFirstByUserIdAndOrderStatusOrderByOrderDateDesc(userId, OrderStatus.PENDING_PAYMENT)
				.orElse(null);
		if (pendingOrder != null) {
			return toOrderDTO(pendingOrder);
		}
		
		Cart cart = cartRepository.findByUserId(userId).orElseThrow(() -> new NotFoundException("Cart not found !!!"));
		
		Order order = new Order();
		
		order.setUser(user);
		
		order.setOrderDate(LocalDateTime.now());
		
		if (cart.getItems() == null || cart.getItems().isEmpty()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cannot place an order with an empty cart.");
		}

		order.setOrderStatus(OrderStatus.PENDING_PAYMENT);
		
		ArrayList<OrderItems> orderItems = new ArrayList<>();
		
		double totalAmt = 0.0;
		
		for (CartItems cartItem : cart.getItems()) {
			if (cartItem.getBook() != null && cartItem.getBook().isDeleted()) {
				throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The cart contains a book that is no longer available.");
			}
			if (cartItem.getBook() == null || cartItem.getQuantity() == null || cartItem.getQuantity() < 1
					|| cartItem.getBook().getBookPrice() == null
					|| !Double.isFinite(cartItem.getBook().getBookPrice())
					|| cartItem.getBook().getBookPrice() <= 0) {
				throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The cart contains an invalid book or quantity.");
			}
			
			OrderItems items = new OrderItems();
			
			items.setBook(cartItem.getBook());
			items.setBookTitle(cartItem.getBook().getBookTitle());
			items.setQuantity(cartItem.getQuantity());
			items.setPrice(cartItem.getBook().getBookPrice());
			items.setOrder(order);
			
			totalAmt += cartItem.getQuantity() * cartItem.getBook().getBookPrice();
			
			orderItems.add(items);
		}
		
		double deliveryFee = 2.0;
		if (!Double.isFinite(totalAmt) || totalAmt <= 0) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The order total is invalid.");
		}
		
		order.setTotalAmount(totalAmt + deliveryFee);
		
		order.setOrderItems(orderItems);
		
		Order savedOrder = orderRepository.save(order);
		
		return toOrderDTO(savedOrder);
	}

//	IMP method
	
	private OrderDTO toOrderDTO(Order order) {
		
		OrderDTO dto = modelMapper.map(order, OrderDTO.class);
		dto.setUserId(order.getUser() == null ? null : order.getUser().getId());
		ArrayList<OrderItemsDTO> itemDTOs = new ArrayList<>();
		if (order.getOrderItems() != null) {
			for (OrderItems orderItem : order.getOrderItems()) {
				OrderItemsDTO itemDTO = modelMapper.map(orderItem, OrderItemsDTO.class);
				if (orderItem.getBook() != null) {
					itemDTO.setBookId(orderItem.getBook().getBookId());
					itemDTO.setBookTitle(orderItem.getBookTitle() != null
							? orderItem.getBookTitle() : orderItem.getBook().getBookTitle());
				} else {
					itemDTO.setBookTitle(orderItem.getBookTitle() != null ? orderItem.getBookTitle() : "Removed Item");
				}
				itemDTO.setBookPrice(orderItem.getPrice());
				itemDTOs.add(itemDTO);
			}
		}
		dto.setOrderItems(itemDTOs);
		return dto;
	}
	@Override
	public List<OrderDTO> getOrderByUser(Integer userId) {
		return orderRepository.findByUserId(userId).stream().map(this::toOrderDTO).toList();
	}

	@Override
	public OrderDTO getOrderById(Integer orderId) {
		
		Order order = orderRepository.findById(orderId).orElseThrow(() -> new NotFoundException("Order not found !!!"));
		return toOrderDTO(order);
	}

	@Override
	public OrderDTO confirmOrder(Integer orderId) {

		Order order = orderRepository.findById(orderId).orElseThrow(() -> new NotFoundException("Order not Found !!"));
		requireStatus(order, OrderStatus.PLACED);
		
		order.setOrderStatus(OrderStatus.CONFIRMED);
		
		Order savedOrder = orderRepository.save(order);
		
		return toOrderDTO(savedOrder);
	}

	@Override
	public OrderDTO prepareOrder(Integer orderId) {

		Order order = orderRepository.findById(orderId).orElseThrow(() -> new NotFoundException("Order not Found !!"));
		requireStatus(order, OrderStatus.CONFIRMED);
		order.setOrderStatus(OrderStatus.PREPARING);
		
		Order savedOrder = orderRepository.save(order);
		
		return toOrderDTO(savedOrder);
	}

	@Override
	public OrderDTO deliverOrder(Integer orderId) {
		
		Order order = orderRepository.findById(orderId).orElseThrow(() -> new NotFoundException("Order not Found !!"));
		requireStatus(order, OrderStatus.PREPARING);
		
		order.setOrderStatus(OrderStatus.DELIVERED);
		
		Order savedOrder = orderRepository.save(order);
		
		return toOrderDTO(savedOrder);
	}

	@Override
	public OrderDTO cancelOrder(Integer orderId) {
		
		Order order = orderRepository.findById(orderId).orElseThrow(() -> new NotFoundException("Order not found !!"));
		if (order.getOrderStatus() == OrderStatus.PENDING_PAYMENT) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Pending payment orders must be cancelled through payment checkout.");
		}
		
		order.setOrderStatus(OrderStatus.CANCELLED);
		
		Order savedOrder = orderRepository.save(order);
		
		return toOrderDTO(savedOrder);
	}

	@Override
	public List<OrderDTO> getOrdersByStatus(OrderStatus orderStatus) {
		
		return orderRepository.findByOrderStatus(orderStatus).stream().map(this::toOrderDTO).toList();
	}

	@Override
	public List<OrderDTO> getAllOrders() {
		
		return orderRepository.findAll().stream().map(this::toOrderDTO).toList();
	}

	@Override
	public void deleteOrder(Integer orderId) {

		Order order = orderRepository.findById(orderId).orElseThrow(() -> new NotFoundException("Order not found !!"));
		
		orderRepository.delete(order);
	}

	private void requireStatus(Order order, OrderStatus requiredStatus) {
		if (order.getOrderStatus() != requiredStatus) {
			throw new ResponseStatusException(HttpStatus.CONFLICT,
					"Order must be " + requiredStatus + " before this status transition.");
		}
	}
	
	
}
