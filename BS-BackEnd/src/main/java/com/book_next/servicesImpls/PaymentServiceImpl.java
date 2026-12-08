package com.book_next.servicesImpls;

import java.time.LocalDateTime;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.book_next.dtos.PaymentDTO;
import com.book_next.entities.Order;
import com.book_next.entities.Payment;
import com.book_next.enums.PaymentStatus;
import com.book_next.exceptions.NotFoundException;
import com.book_next.repositories.OrderRepository;
import com.book_next.repositories.PaymentRepository;
import com.book_next.services.PaymentService;

@Service
public class PaymentServiceImpl implements PaymentService {
	
	@Autowired
	private PaymentRepository paymentRepository;
	
	@Autowired
	private OrderRepository orderRepository;
	
	@Autowired
	private ModelMapper modelMapper;

	@Override
	public PaymentDTO createPayment(PaymentDTO paymentDTO, Integer orderId) {

		Order order = orderRepository.findById(orderId).orElseThrow(() -> new NotFoundException("Order not found !!"));
		
		Payment payment = modelMapper.map(paymentDTO, Payment.class);
		
		payment.setAmount(order.getTotalAmount());
		payment.setMethod(paymentDTO.getMethod());
		payment.setPaymentStatus(PaymentStatus.PENDING);
		payment.setOrder(order);
		payment.setPaymentDate(LocalDateTime.now());
		
		Payment savedPayment = paymentRepository.save(payment);
		
		return modelMapper.map(savedPayment, PaymentDTO.class);
	}

	@Override
	public PaymentDTO getPaymentByOrderId(Integer orderId) {

		Payment payment = paymentRepository.findById(orderId)
				.orElseThrow(() -> new NotFoundException("Payment Not Found !"));

		return modelMapper.map(payment, PaymentDTO.class);
	}

	@Override
	public List<PaymentDTO> getPayementsByStatus(PaymentStatus paymentStatus) {
		// TODO Auto-generated method stub
		return paymentRepository.findByPaymentStatus(paymentStatus)
				.stream()
				.map((r) -> modelMapper
						.map(r, PaymentDTO.class))
				.toList();
	}

}
