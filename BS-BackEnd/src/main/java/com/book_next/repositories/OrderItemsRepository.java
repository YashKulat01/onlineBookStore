package com.book_next.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.book_next.entities.OrderItems;

public interface OrderItemsRepository extends JpaRepository<OrderItems, Integer> {
	List<OrderItems> findByBook_BookId(Integer bookId);
}
