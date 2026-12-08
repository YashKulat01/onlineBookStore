/**
 *  AUTHOR:-> YASH KULAT;
 */
package com.book_next.services;

import java.util.List;

import com.book_next.dtos.PaymentDTO;
import com.book_next.enums.PaymentStatus;

/**
 * THIS SERVICE INTERFACE OF PAYMENT ENTITY;
 */

public interface PaymentService {

	PaymentDTO createPayment(PaymentDTO paymentDTO, Integer orderId);

	PaymentDTO getPaymentByOrderId(Integer orderId);

	List<PaymentDTO> getPayementsByStatus(PaymentStatus paymentStatus);
}
