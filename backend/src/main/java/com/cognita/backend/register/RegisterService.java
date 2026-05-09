package com.cognita.backend.register;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cognita.backend.core.SecurityUtil;
import com.cognita.backend.core.User;
import com.cognita.backend.core.UserRepository;

@Service
public class RegisterService {
    
    @Autowired
    private UserRepository userRepository;

    public User createAccount(User user) {
        // 1. Grab the raw password and encrypt it
        String encryptedPassword = SecurityUtil.encryptPassword(user.getPassword());
        
        // 2. Set the encrypted password back into the user object
        user.setPassword(encryptedPassword);
        
        // 3. Save the safely encrypted user to Supabase
        return userRepository.save(user);
    }
}