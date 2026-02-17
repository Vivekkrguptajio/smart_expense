package com.example.backend;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.beans.factory.annotation.Autowired;
import com.example.backend.model.User;
import com.example.backend.model.Profile;
import com.example.backend.repository.UserRepository;
import com.example.backend.controller.AuthController;
import com.example.backend.controller.ProfileController;

@SpringBootTest
class BackendApplicationTests {

	@Autowired
	private UserRepository userRepository;

	@Autowired
	private AuthController authController;

	@Test
	void contextLoads() {
	}

	@Test
	void testDatabaseConnection() {
		User user = new User();
		user.setName("Test User");
		String email = "test" + System.currentTimeMillis() + "@example.com";
		user.setEmail(email);
		user.setPassword("password");
		userRepository.save(user);

		User found = userRepository.findByEmail(email);
		assert found != null;
		assert found.getEmail().equals(email);
	}

	@Test
	void testLogin() {
		User user = new User();
		String email = "login" + System.currentTimeMillis() + "@example.com";
		user.setEmail(email);
		user.setPassword("password");
		userRepository.save(user);

		User loginRequest = new User();
		loginRequest.setEmail(email);
		loginRequest.setPassword("password");

		User loggedIn = authController.login(loginRequest);
		assert loggedIn != null;
		assert loggedIn.getEmail().equals(email);
	}

	@Autowired
	private ProfileController profileController;

	@Test
	void testProfileCreation() {
		User user = new User();
		String email = "profile" + System.currentTimeMillis() + "@example.com";
		user.setEmail(email);
		user.setPassword("password");
		userRepository.save(user);

		Profile profile = new Profile();
		profile.setFullName("Test User Profile");
		profile.setPhone("1234567890");
		profile.setLocation("Test City");

		Profile created = profileController.createOrUpdateProfile(user.getId(), profile);
		assert created != null;
		assert created.getUser().getId().equals(user.getId());
		assert created.getFullName().equals("Test User Profile");

		// Verify fallback
		User user2 = new User();
		user2.setName("Fallback User");
		String email2 = "fallback" + System.currentTimeMillis() + "@example.com";
		user2.setEmail(email2);
		user2.setPassword("password");
		userRepository.save(user2);

		Profile fallbackProfile = profileController.getProfile(user2.getId());
		assert fallbackProfile != null;
		assert fallbackProfile.getFullName().equals("Fallback User");
	}
}
