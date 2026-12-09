/**
 *  AUTHOR:-> YASH KULAT;
 */
package com.book_next.controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.book_next.dtos.OrderDTO;
import com.book_next.enums.OrderStatus;
import com.book_next.services.OrderService;
import com.book_next.entities.User;
import com.book_next.enums.AppRole;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;

/**
 * 	THIS CONTROLLER CLASS OF ORDER ENTITY;
 */

@RestController
@RequestMapping("/orders")
public class OrderController {
	
	@Autowired
	private OrderService orderService;
	
	@PostMapping("/place/{user_id}")
	public ResponseEntity<OrderDTO> placeOrder(@PathVariable Integer user_id,
			@AuthenticationPrincipal User currentUser) {
		if (currentUser == null || !user_id.equals(currentUser.getId())) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only place orders for your own account.");
		}
		return ResponseEntity.ok(orderService.placeOrder(user_id));
	}
	
	@GetMapping("/get_orders/{user_id}")
	public ResponseEntity<List<OrderDTO>> getOrderByUser(@PathVariable Integer user_id,
			@AuthenticationPrincipal User currentUser) {
		if (currentUser == null || (currentUser.getRole().getRoleName() != AppRole.ROLE_ADMIN
				&& !user_id.equals(currentUser.getId()))) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only view your own orders.");
		}
		return ResponseEntity.ok(orderService.getOrderByUser(user_id));
	}
	
	@GetMapping("/get_order/{order_id}")
	public ResponseEntity<OrderDTO> getOrderById(@PathVariable Integer order_id,
			@AuthenticationPrincipal User currentUser) {
		OrderDTO order = orderService.getOrderById(order_id);
		if (currentUser == null || (currentUser.getRole().getRoleName() != AppRole.ROLE_ADMIN
				&& !Objects.equals(order.getUserId(), currentUser.getId()))) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only view your own orders.");
		}
		return ResponseEntity.ok(order);
	}
	
	@PutMapping("/{id}/confirm")
	public ResponseEntity<OrderDTO> confirmOrder(@PathVariable Integer id) {		
		return ResponseEntity.ok(orderService.confirmOrder(id));
	}
	
	@PutMapping("/{id}/prepare")
	public ResponseEntity<OrderDTO> prepareOrder(@PathVariable Integer id) {		
		return ResponseEntity.ok(orderService.prepareOrder(id));
	}
	
	@PutMapping("/{id}/deliver")
	public ResponseEntity<OrderDTO> deliverOrder(@PathVariable Integer id) {		
		return ResponseEntity.ok(orderService.deliverOrder(id));
	}
	
	@PutMapping("/{id}/cancel")
	public ResponseEntity<OrderDTO> cancelOrder(@PathVariable Integer id) {		
		return ResponseEntity.ok(orderService.cancelOrder(id));
	}
	
	@GetMapping("/by_status/{status}")
	public ResponseEntity<List<OrderDTO>> getOrdersByStatus(@PathVariable OrderStatus status) {
		return ResponseEntity.ok(orderService.getOrdersByStatus(status));
	}
	
	@GetMapping("/get_all")
	public ResponseEntity<List<OrderDTO>> getAllOrders(){
		return ResponseEntity.ok(orderService.getAllOrders());
	}
	
	@DeleteMapping("del_order/{id}")
	public ResponseEntity<Map<String, String>> deleteOrder(@PathVariable Integer id){
		orderService.deleteOrder(id);
		
		HashMap<String, String> map = new HashMap<String, String>();
		map.put("Message: ", "Order Deleted!!");
		
		return ResponseEntity.ok(map);
	}
}
