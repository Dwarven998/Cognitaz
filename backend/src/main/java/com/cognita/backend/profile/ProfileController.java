package com.cognita.backend.profile;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.cognita.backend.core.User;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3006", "http://localhost:3007", "https://cognitaz-4.onrender.com"})
public class ProfileController {

    @Autowired
    private ProfileService profileService;

    // Expose stats for Dashboard and Profile screens
    @GetMapping("/stats")
    public ResponseEntity<?> getStats(@org.springframework.web.bind.annotation.RequestHeader("Authorization") String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.badRequest().body("Missing or invalid Authorization header");
        }
        String email = authHeader.replace("Bearer ", "").trim();
        java.util.Map<String, Object> stats = profileService.getProfileStats(email);
        if (stats != null) {
            return ResponseEntity.ok(stats);
        }
        return ResponseEntity.notFound().build();
    }

    // API 3a: Get Profile (name & email only — no BLOB, no 500)
    @GetMapping("/{email:.+}")
    public ResponseEntity<?> getProfile(@PathVariable String email) {
        User user = profileService.getProfile(email);
        if (user != null) {
            return ResponseEntity.ok(user);
        }
        return ResponseEntity.notFound().build();
    }

    // API 3b: Get Profile Photo (BLOB loaded in isolation)
    @GetMapping("/{email:.+}/photo")
    public ResponseEntity<?> getProfilePhoto(@PathVariable String email) {
        try {
            String base64Photo = profileService.getProfilePhoto(email);
            return ResponseEntity.ok(Map.of("profilePhoto", base64Photo != null ? base64Photo : ""));
        } catch (Exception e) {
            System.err.println("Error in getProfilePhoto: " + e.getMessage());
            return ResponseEntity.ok(Map.of("profilePhoto", ""));
        }
    }

    // API 4: Edit Profile
    @PutMapping("/edit")
    public ResponseEntity<?> editProfile(@RequestBody ProfileUpdateRequest request) {
        try {
            if (request.getEmail() == null || request.getEmail().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }
            if (request.getFullName() == null || request.getFullName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Full name is required");
            }

            profileService.updateProfile(request.getEmail().trim(), request.getFullName().trim());
            return ResponseEntity.ok("Profile updated successfully");
        } catch (Exception e) {
            System.err.println("Error in editProfile: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    // API 5: Edit Password
    @PutMapping("/password")
    public ResponseEntity<?> editPassword(@RequestBody PasswordUpdateRequest request) {
        try {
            if (request.getEmail() == null || request.getEmail().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }
            if (request.getNewPassword() == null || request.getNewPassword().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Password is required");
            }
            if (request.getNewPassword().length() < 8) {
                return ResponseEntity.badRequest().body("Password must be at least 8 characters");
            }

            boolean success = profileService.updatePassword(request.getEmail().trim(), request.getNewPassword());
            if (success) {
                return ResponseEntity.ok("Password updated successfully");
            }
            return ResponseEntity.badRequest().body("User not found");
        } catch (Exception e) {
            System.err.println("Error in editPassword: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    // API 6: Upload Photo
    @PostMapping("/photo")
    public ResponseEntity<?> uploadPhoto(@RequestParam("email") String email, @RequestParam("file") MultipartFile file) {
        try {
            if (email == null || email.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }
            if (file == null || file.isEmpty()) {
                return ResponseEntity.badRequest().body("File is required");
            }

            String base64Image = profileService.uploadPhoto(email.trim(), file);
            return ResponseEntity.ok(Map.of(
                "message", "Photo uploaded successfully",
                "imageRef", "data:" + file.getContentType() + ";base64," + base64Image
            ));
        } catch (Exception e) {
            System.err.println("Error in uploadPhoto: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}