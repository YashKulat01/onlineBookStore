/**
 * 	AUTHOR:-> YASH KULAT;
 */
package com.book_next.services;

import java.util.List;

import com.book_next.dtos.OrderDTO;
import com.book_next.enums.OrderStatus;

/**
 *  THIS IS SERVICE INTERFACE OF ORDER ENTITY; 
 */
public interface OrderService {
	
	OrderDTO placeOrder(Integer userId);
	
	List<OrderDTO> getOrderByUser(Integer userId);
	
	OrderDTO getOrderById(Integer orderId);
	
	OrderDTO confirmOrder(Integer orderId);
	
	OrderDTO prepareOrder(Integer orderId);
	
	OrderDTO deliverOrder(Integer orderId);
	
	OrderDTO cancelOrder(Integer orderId);
	
	List<OrderDTO> getOrdersByStatus(OrderStatus orderStatus);
	
	List<OrderDTO> getAllOrders();
	
	void deleteOrder(Integer orderId);
}
