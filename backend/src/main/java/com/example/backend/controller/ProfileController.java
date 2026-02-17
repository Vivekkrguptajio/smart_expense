package com.example.backend.controller;

import com.example.backend.model.Profile;
import com.example.backend.model.User;
import com.example.backend.repository.ProfileRepository;
import com.example.backend.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/profiles")
@CrossOrigin
public class ProfileController {

    private final ProfileRepository profileRepository;
    private final UserRepository userRepository;

    public ProfileController(ProfileRepository profileRepository, UserRepository userRepository) {
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
    }

    @PostMapping("/{userId}")
    public Profile createOrUpdateProfile(@PathVariable Long userId, @RequestBody Profile profile) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return profileRepository.findByUserId(userId)
                .map(existingProfile -> {
                    existingProfile.setFullName(profile.getFullName());
                    existingProfile.setPhone(profile.getPhone());
                    existingProfile.setLocation(profile.getLocation());
                    existingProfile.setProfilePic(profile.getProfilePic());
                    return profileRepository.save(existingProfile);
                })
                .orElseGet(() -> {
                    profile.setUser(user);
                    return profileRepository.save(profile);
                });
    }

    @GetMapping("/{userId}")
    public Profile getProfile(@PathVariable Long userId) {
        return profileRepository.findByUserId(userId)
                .or(() -> userRepository.findById(userId).map(user -> {
                    Profile p = new Profile();
                    p.setFullName(user.getName());
                    // We set user but don't save, so frontend sees it
                    p.setUser(user);
                    return p;
                }))
                .orElse(null);
    }

    @DeleteMapping("/{userId}/user")
    public void deleteAccount(@PathVariable Long userId) {
        if (userRepository.existsById(userId)) {
            userRepository.deleteById(userId);
        } else {
            throw new RuntimeException("User not found");
        }
    }
}
