/**
 *  AUTHOR:-> YASH KULAT;
 */
package com.book_next.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 	THIS IS DATA TRANSFER OBJECT OF ADDRESS ENTITY;
 */

@Data
@AllArgsConstructor
@NoArgsConstructor

public class AddressDTO {
	
	private Integer id;

	private String firstName;

	private String lastName;

	private String email;

	private String street;

	private String city;

	private String state;

	private Integer zipCode;

	private String country;

	private Long phone;
}
