package com.cognita.backend.core;

import java.security.MessageDigest;
import java.util.Base64;

public class SecurityUtil {
    // Hashes the password so it is encrypted in Supabase
    public static String encryptPassword(String password) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(password.getBytes("UTF-8"));
            return Base64.getEncoder().encodeToString(hash);
        } catch (Exception ex) {
            throw new RuntimeException("Error encrypting password", ex);
        }
    }
}