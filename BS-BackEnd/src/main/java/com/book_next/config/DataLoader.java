package com.book_next.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.book_next.entities.Role;
import com.book_next.entities.User;
import com.book_next.enums.AppRole;
import com.book_next.repositories.RoleRepository;
import com.book_next.repositories.UserRepository;

@Component
public class DataLoader implements CommandLineRunner {

	private final RoleRepository roleRepository;
	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;

	public DataLoader(RoleRepository roleRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
		this.roleRepository = roleRepository;
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
	}

	@Override
	public void run(String... args) {
		for (AppRole appRole : AppRole.values()) {
			roleRepository.findByRoleName(appRole).orElseGet(() -> {
				Role role = new Role();
				role.setRoleName(appRole);
				return roleRepository.save(role);
			});
		}

		String adminEmail = "admin@booknext.com";
		if (userRepository.findByEmail(adminEmail).isEmpty()) {
			Role adminRole = roleRepository.findByRoleName(AppRole.ROLE_ADMIN).orElseThrow();
			User admin = new User();
			admin.setName("Admin");
			admin.setEmail(adminEmail);
			admin.setPassword(passwordEncoder.encode("Admin@123"));
			admin.setPhoneNo("0000000000");
			admin.setRole(adminRole);
			userRepository.save(admin);
		}
	}
}
