/**
 *  AUTHOR:-> YASH KULAT;
 */
package com.book_next.services;

import com.razorpay.Order;
import com.razorpay.RazorpayException;

/**
 *  THIS IS THE RAZORPAY SERICE INTERFACE
 */
public interface RazorpayService {
	
	Order createOrder(double amount) throws RazorpayException;
	
	boolean verifyPayment(String paymentId, String orderId, String signature) throws RazorpayException;
	
}
