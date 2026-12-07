/**
 * AUTHOR:-> YASH KULAT;
 */
package com.book_next.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.book_next.entities.Address;
import java.util.List;


/**
 *  THIS IS REPOSITORY INTERFACE OF THE ADDRESS ENTITY;
 */
public interface AddressRepository extends JpaRepository<Address, Integer>{
	
	List<Address> findByCity(String city);
	
	List<Address> findByState(String state);
}
