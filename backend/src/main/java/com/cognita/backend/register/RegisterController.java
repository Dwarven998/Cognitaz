package com.cognita.backend.register;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cognita.backend.core.User;

@RestController
@RequestMapping("/api/register")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3006", "http://localhost:3002", "http://localhost:3007", "https://cognitaz-4.onrender.com"})
public class RegisterController {

    @Autowired
    private RegisterService registerService;

    @PostMapping
    public ResponseEntity<String> register(@RequestBody User user) {
        try {
            registerService.createAccount(user);
            return ResponseEntity.ok("Registration successful");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Email already exists or invalid data");
        }
    }
}