/**
 *  AUTHOR:-> YASH KULAT;
 */
package com.book_next.services;

import java.util.List;

import com.book_next.dtos.AddressDTO;

/**
 * ADDRESS SERVICE INTERFACE;
 */

public interface AddressService {

	AddressDTO addAddress(AddressDTO addressDTO);

	AddressDTO addAddressToOrder(Integer orderId, AddressDTO addressDTO);

	AddressDTO getAddressById(Integer id);

	List<AddressDTO> getAllAddresses();

	void deleteAddress(Integer id);

	List<AddressDTO> getAddressByCity(String cityString);

	List<AddressDTO> getAddressByState(String stateString);
}
