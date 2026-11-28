/**
 * 	AUTHOR:-> YASH KULAT;
 */
package com.book_next.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.book_next.entities.Order;
import com.book_next.enums.OrderStatus;


/**
 * 	THIS IS REPOSITORY INTERFACE OF ORDER ENTITY;
 */
public interface OrderRepository extends JpaRepository<Order, Integer>{
	
	List<Order> findByUserId(Integer userId);
	
	List<Order> findByOrderStatus(OrderStatus orderStatus);
}
