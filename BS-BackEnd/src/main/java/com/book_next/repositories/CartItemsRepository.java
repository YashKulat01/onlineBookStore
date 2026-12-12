package com.book_next.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.book_next.entities.CartItems;

public interface CartItemsRepository extends JpaRepository<CartItems, Integer> {
	List<CartItems> findByBook_BookId(Integer bookId);
}
