/**
 * 	AUTHOR:-> YASH KULAT;
 */
package com.book_next.entities;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * THIS IS ADDRESS ENTITY CLASS;
 */

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Address {

	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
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

	@OneToOne(mappedBy = "address", cascade = CascadeType.ALL)
	@JsonBackReference
	private Order order;
}
