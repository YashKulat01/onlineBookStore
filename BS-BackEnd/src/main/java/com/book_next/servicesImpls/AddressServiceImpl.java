/**
 *  AUTHOR-> YASH KULAT;
 */
package com.book_next.servicesImpls;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.book_next.dtos.AddressDTO;
import com.book_next.entities.Address;
import com.book_next.entities.Order;
import com.book_next.exceptions.NotFoundException;
import com.book_next.repositories.AddressRepository;
import com.book_next.repositories.OrderRepository;
import com.book_next.services.AddressService;

/**
 * THIS IS ADDRESS SERVICE IMPL CLASS;
 */

@Service
public class AddressServiceImpl implements AddressService {

	@Autowired
	private OrderRepository orderRepository;

	@Autowired
	private AddressRepository addressRepository;

	@Autowired
	private ModelMapper modelMapper;

	@Override
	public AddressDTO addAddress(AddressDTO addressDTO) {

		Address address = modelMapper.map(addressDTO, Address.class);

		Address savedAddress = addressRepository.save(address);

		return modelMapper.map(savedAddress, AddressDTO.class);
	}

	@Override
	public AddressDTO addAddressToOrder(Integer orderId, AddressDTO addressDTO) {

		Order order = orderRepository.findById(orderId).orElseThrow(() -> new NotFoundException("Order not found !!"));

		Address address = order.getAddress();
		if (address == null) {
			address = modelMapper.map(addressDTO, Address.class);
		} else {
			address.setFirstName(addressDTO.getFirstName());
			address.setLastName(addressDTO.getLastName());
			address.setEmail(addressDTO.getEmail());
			address.setStreet(addressDTO.getStreet());
			address.setCity(addressDTO.getCity());
			address.setState(addressDTO.getState());
			address.setZipCode(addressDTO.getZipCode());
			address.setCountry(addressDTO.getCountry());
			address.setPhone(addressDTO.getPhone());
		}

		address.setOrder(order);
		order.setAddress(address);

		Address savedAddress = addressRepository.save(address);

		orderRepository.save(order);

		return modelMapper.map(savedAddress, AddressDTO.class);
	}

	@Override
	public AddressDTO getAddressById(Integer id) {

		Address address = addressRepository.findById(id)
				.orElseThrow(() -> new NotFoundException("Address not Found !"));

		return modelMapper.map(address, AddressDTO.class);
	}

	@Override
	public List<AddressDTO> getAllAddresses() {
		return addressRepository.findAll()
				.stream()
				.map(address -> modelMapper
						.map(address, AddressDTO.class))
				.toList();
	}

	@Override
	public void deleteAddress(Integer id) {
		addressRepository.deleteById(id);
	}

	@Override
	public List<AddressDTO> getAddressByCity(String cityString) {
		return addressRepository.findByCity(cityString)
				.stream()
				.map(address -> modelMapper
						.map(address, AddressDTO.class))
				.toList();
	}

	@Override
	public List<AddressDTO> getAddressByState(String stateString) {
		return addressRepository.findByState(stateString)
				.stream()
				.map(address -> modelMapper
						.map(address, AddressDTO.class))
				.toList();
	}
}
