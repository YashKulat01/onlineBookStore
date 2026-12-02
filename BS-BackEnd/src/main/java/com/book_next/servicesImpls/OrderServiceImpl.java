package com.book_next.servicesImpls;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.book_next.dtos.OrderDTO;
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
		
		Cart cart = cartRepository.findByUserId(userId).orElseThrow(() -> new NotFoundException("Cart not found !!!"));
		
		Order order = new Order();
		
		order.setUser(user);
		
		order.setOrderDate(LocalDateTime.now());
		
		order.setOrderStatus(OrderStatus.PLACED);
		
		ArrayList<OrderItems> orderItems = new ArrayList<>();
		
		double totalAmt = 0.0;
		
		for (CartItems cartItem : cart.getItems()) {
			
			OrderItems items = new OrderItems();
			
			items.setBook(cartItem.getBook());
			items.setQuantity(cartItem.getQuantity());
			items.setPrice(cartItem.getBook().getBookPrice());
			items.setOrder(order);
			
			totalAmt += cartItem.getQuantity() * cartItem.getBook().getBookPrice();
			
			orderItems.add(items);
		}
		
		double deliveryFee = 2.0;
		
		order.setTotalAmount(totalAmt + deliveryFee);
		
		order.setOrderItems(orderItems);
		
		cart.getItems().clear();
		
		Order savedOrder = orderRepository.save(order);
		
		return modelMapper.map(savedOrder, OrderDTO.class);
	}

//	IMP method
	
	private OrderDTO toOrderDTO(Order order) {
		
		OrderDTO dto = modelMapper.map(order, OrderDTO.class);
		
		if (dto.getOrderItems() != null && order.getOrderItems() != null) {
			
			for(int i = 0; i < order.getOrderItems().size() && i < dto.getOrderItems().size(); i++) {
				OrderItems orderItem = order.getOrderItems().get(i);
				
				if (orderItem.getBook() != null) {
					
					dto.getOrderItems().get(i).setBookTitle(orderItem.getBookTitle());
					dto.getOrderItems().get(i).setBookId(orderItem.getBook().getBookId());
					dto.getOrderItems().get(i).setBookPrice(orderItem.getBook().getBookPrice());
				} else {
					
					dto.getOrderItems().get(i).setBookTitle(orderItem.getBookTitle() != null ? orderItem.getBookTitle() : "Removed Item");
					dto.getOrderItems().get(i).setBookPrice(orderItem.getPrice());				}
			}
		}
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
		
		order.setOrderStatus(OrderStatus.CONFIRMED);
		
		Order savedOrder = orderRepository.save(order);
		
		return toOrderDTO(savedOrder);
	}

	@Override
	public OrderDTO prepareOrder(Integer orderId) {

		Order order = orderRepository.findById(orderId).orElseThrow(() -> new NotFoundException("Order not Found !!"));
		order.setOrderStatus(OrderStatus.PREPARING);
		
		Order savedOrder = orderRepository.save(order);
		
		return toOrderDTO(savedOrder);
	}

	@Override
	public OrderDTO deliverOrder(Integer orderId) {
		
		Order order = orderRepository.findById(orderId).orElseThrow(() -> new NotFoundException("Order not Found !!"));
		
		order.setOrderStatus(OrderStatus.DELIVERED);
		
		Order savedOrder = orderRepository.save(order);
		
		return modelMapper.map(savedOrder, OrderDTO.class);
	}

	@Override
	public OrderDTO cancelOrder(Integer orderId) {
		
		Order order = orderRepository.findById(orderId).orElseThrow(() -> new NotFoundException("Order not found !!"));
		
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
	
	
}
