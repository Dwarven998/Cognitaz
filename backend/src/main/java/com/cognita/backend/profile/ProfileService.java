package com.cognita.backend.profile;

import java.util.Base64;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.cognita.backend.core.SecurityUtil;
import com.cognita.backend.core.User;
import com.cognita.backend.core.UserRepository;
import com.cognita.backend.core.UserRepository.UserAuthProjection;

@Service
public class ProfileService {

    @Autowired
    private UserRepository userRepository;

    // 3a. GET PROFILE — name & email only, no BLOB (safe for general use)
    public User getProfile(String email) {
        return userRepository.findProfileByEmail(email)
            .map(p -> {
                User u = new User();
                u.setId(p.getId());
                u.setEmail(p.getEmail());
                u.setFullName(p.getFullName());
                return u;
            })
            .orElse(null);
    }

    // 3b. GET PROFILE PHOTO
    // @Transactional is REQUIRED here: profilePhoto is FetchType.LAZY on the User
    // entity. Without this annotation, the Hibernate session closes as soon as
    // findByEmail() returns, and getProfilePhoto() silently returns null when
    // accessed inside the .map() — causing the photo to disappear after logout/login.
    @Transactional(readOnly = true)
    public String getProfilePhoto(String email) {
        return userRepository.findByEmail(email)
            .filter(u -> u.getProfilePhoto() != null)
            .map(u -> Base64.getEncoder().encodeToString(u.getProfilePhoto()))
            .orElse(null);
    }

    // 4. EDIT PROFILE (optimized - doesn't load BLOB)
    public void updateProfile(String email, String newFullName) {
        userRepository.updateFullName(email, newFullName);
    }

    // 5. EDIT PASSWORD (optimized - doesn't load BLOB)
    public boolean updatePassword(String email, String newPassword) {
        Optional<UserAuthProjection> userExists = userRepository.findByEmailForAuth(email);
        if (userExists.isPresent()) {
            String encryptedPassword = SecurityUtil.encryptPassword(newPassword);
            userRepository.updatePasswordByEmail(email, encryptedPassword);
            return true;
        }
        return false;
    }

    // 6. UPLOAD PHOTO (optimized - only updates photo column)
    public String uploadPhoto(String email, MultipartFile file) throws Exception {
        Optional<UserAuthProjection> userExists = userRepository.findByEmailForAuth(email);
        if (userExists.isPresent()) {
            String contentType = file.getContentType();
            if (contentType == null || !(contentType.equals("image/jpeg") || contentType.equals("image/png"))) {
                throw new Exception("Only .png and .jpg files are allowed");
            }

            byte[] bytes = file.getBytes();
            userRepository.updateProfilePhoto(email, bytes);

            return Base64.getEncoder().encodeToString(bytes);
        }
        throw new Exception("User not found");
    }
}