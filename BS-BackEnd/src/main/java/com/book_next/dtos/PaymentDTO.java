/**
 *  AUTHOR:-> YASH KULAT;
 */
package com.book_next.dtos;

import java.time.LocalDateTime;

import com.book_next.enums.PaymentStatus;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 
 *  THIS IS DATA TRANSFER OBJECT OF PAYMENT ENTITY;
 */

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PaymentDTO {
	
private Integer id;
	
	private String method;
	
	private PaymentStatus payementStatus;
	
	private Integer orderId;
	
	private Double amount;
	
	private LocalDateTime localDateTime;

	private String razorpayOrderId;

	private String razorpayPaymentId;
}
