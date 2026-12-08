/**
 * AUTHOR:-> YASH KULAT;
 */
package com.book_next.entities;

import java.time.LocalDateTime;

import com.book_next.enums.PaymentStatus;
import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 *  THIS IS PAYMENT ENTITY CLASS;
 */

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity

public class Payment {
	
	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	private Integer id;
	
	@Enumerated(EnumType.STRING)
	private PaymentStatus paymentStatus;
	
	private Double amount;
	
	private String method;

	private String razorpayOrderId;

	private String razorpayPaymentId;
	
	@OneToOne(cascade = CascadeType.ALL)
	@JsonBackReference
	private Order order;
	
	private LocalDateTime paymentDate;
}
