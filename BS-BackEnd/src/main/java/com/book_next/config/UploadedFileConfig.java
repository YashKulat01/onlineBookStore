package com.book_next.config;

import java.nio.file.Paths;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class UploadedFileConfig implements WebMvcConfigurer {

	@Override
	public void addResourceHandlers(ResourceHandlerRegistry registry) {
		String uploadDirectory = Paths.get("uploads").toAbsolutePath().normalize().toUri().toString();
		if (!uploadDirectory.endsWith("/")) {
			uploadDirectory += "/";
		}
		registry.addResourceHandler("/uploads/**").addResourceLocations(uploadDirectory);
	}
}
