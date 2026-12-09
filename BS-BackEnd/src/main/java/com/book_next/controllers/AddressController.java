/**
 *  AUTHOR:-> YASH KULAT;
 */
package com.book_next.controllers;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.book_next.dtos.AddressDTO;
import com.book_next.entities.Order;
import com.book_next.entities.User;
import com.book_next.enums.OrderStatus;
import com.book_next.repositories.OrderRepository;
import com.book_next.services.AddressService;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


/**
 *  THIS IS ADDRESS CONTROLLER CLASS OF ADDRESS ENTITY; 
 */

@RestController
@RequestMapping("/address")

public class AddressController {
	
	@Autowired
	private AddressService addressService;

	@Autowired
	private OrderRepository orderRepository;
	
	@PostMapping("/add")
	public ResponseEntity<AddressDTO> addAddress(@RequestBody AddressDTO addressDTO) {
		
		AddressDTO address = addressService.addAddress(addressDTO);
		
		return new ResponseEntity<AddressDTO>(address,HttpStatus.CREATED);
	}
	
	@PostMapping("/add/{id}")
	public ResponseEntity<AddressDTO> addAddress(@PathVariable Integer id, @RequestBody AddressDTO addressDTO,
			@AuthenticationPrincipal User currentUser) {
		Order order = orderRepository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order was not found."));
		if (currentUser == null || order.getUser() == null
				|| !order.getUser().getId().equals(currentUser.getId())) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only add an address to your own order.");
		}
		if (order.getOrderStatus() != OrderStatus.PENDING_PAYMENT) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "The shipping address can no longer be changed.");
		}
		if (addressDTO == null || isBlank(addressDTO.getFirstName()) || isBlank(addressDTO.getLastName())
				|| isBlank(addressDTO.getEmail())
				|| !addressDTO.getEmail().matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")
				|| isBlank(addressDTO.getStreet()) || isBlank(addressDTO.getCity())
				|| isBlank(addressDTO.getState()) || isBlank(addressDTO.getCountry())
				|| addressDTO.getPhone() == null || addressDTO.getPhone() < 1_000_000_000L
				|| addressDTO.getPhone() > 9_999_999_999L
				|| addressDTO.getZipCode() == null || addressDTO.getZipCode() < 1) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A complete and valid shipping address is required.");
		}

		AddressDTO address = addressService.addAddressToOrder(id, addressDTO);

		return new ResponseEntity<AddressDTO>(address, HttpStatus.CREATED);
	}

	private boolean isBlank(String value) {
		return value == null || value.isBlank();
	}

	@GetMapping("/{id}")
	public ResponseEntity<AddressDTO> getAddressById(@PathVariable Integer id) {

		return ResponseEntity.ok(addressService.getAddressById(id));
	}
	
	@GetMapping("/all")
	public ResponseEntity<List<AddressDTO>> getAllAddress() {

		return ResponseEntity.ok(addressService.getAllAddresses());
	}
	
	@DeleteMapping("/del_addrs/{id}")
	public ResponseEntity<Map<String, String>> deleteAddress(@PathVariable Integer id) {
		addressService.deleteAddress(id);

		HashMap<String, String> map = new HashMap<String, String>();

		map.put("Message", "Address Deleted!");

		return ResponseEntity.ok(map);
	}
	
	@GetMapping("/get_addrs/{city}")
	public ResponseEntity<List<AddressDTO>> getAddressByCity(@PathVariable String city) {

		return ResponseEntity.ok(addressService.getAddressByCity(city));
	}
	
	@GetMapping("/get_addrs_by/{state}")
	public ResponseEntity<List<AddressDTO>> getAddressByState(@PathVariable String state) {

		return ResponseEntity.ok(addressService.getAddressByState(state));
	}
	
}
