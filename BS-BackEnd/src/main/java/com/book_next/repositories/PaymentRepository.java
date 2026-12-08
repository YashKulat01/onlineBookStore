/**
 *  AUTHOR:-> YASH KULAT;
 */
package com.book_next.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.book_next.entities.Payment;
import java.util.List;
import com.book_next.enums.PaymentStatus;


/**
 *  THIS IS REPOSITORY INTERFACE OF PAYMENT ENTITY;
 */

public interface PaymentRepository extends JpaRepository<Payment, Integer>{
		
	
	Optional<Payment> findByOrderId(Integer orderId);
	
	List<Payment> findByPaymentStatus(PaymentStatus paymentStatus);
}
