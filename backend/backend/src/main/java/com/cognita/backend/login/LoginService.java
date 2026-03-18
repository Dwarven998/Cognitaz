package com.cognita.backend.login;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cognita.backend.core.SecurityUtil;
import com.cognita.backend.core.UserRepository;
import com.cognita.backend.core.UserRepository.UserAuthProjection;

@Service
public class LoginService {
    
    @Autowired
    private UserRepository userRepository;

    public boolean authenticate(String email, String password) {
        // Use projection to avoid loading BLOB field
        Optional<UserAuthProjection> optionalUserAuth = userRepository.findByEmailForAuth(email);
        
        if (optionalUserAuth.isPresent()) {
            UserAuthProjection userAuth = optionalUserAuth.get();
            // 1. Encrypt the password the user just typed into the login screen
            String encryptedInputPassword = SecurityUtil.encryptPassword(password);
            
            // 2. Compare it to the encrypted password saved in Supabase
            return userAuth.getPassword().equals(encryptedInputPassword);
        }
        return false;
    }
}