package com.cognita.backend.profile;

import java.util.Base64;
import java.util.Optional;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.cognita.backend.core.SecurityUtil;
import com.cognita.backend.core.User;
import com.cognita.backend.core.UserRepository;
import com.cognita.backend.core.UserRepository.UserAuthProjection;
import com.cognita.backend.exam.ExamSessionRepository;
import com.cognita.backend.exam.ExamSession;

@Service
public class ProfileService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ExamSessionRepository sessionRepository;

    // Get dynamic stats calculated server-side from exam sessions
    public Map<String, Object> getProfileStats(String email) {
        User user = userRepository.findByEmail(email).orElse(null);
        if (user == null) {
            return null;
        }

        List<ExamSession> sessions = sessionRepository.findByUserEmailOrderByCompletedAtDesc(email);
        int totalExamsTaken = 0;
        double totalAccuracy = 0;
        int sp = 0;
        int submittedCount = 0;

        for (ExamSession s : sessions) {
            if ("COMPLETED".equals(s.getStatus()) || "SUBMITTED".equals(s.getStatus())) {
                totalExamsTaken++;
                sp += s.getSpEarned();
                if (s.getTotalItems() > 0) {
                    double accuracy = (double) s.getScore() / s.getTotalItems();
                    totalAccuracy += accuracy;
                    submittedCount++;
                }
            }
        }

        int averageScore = submittedCount > 0 ? (int) Math.round((totalAccuracy / submittedCount) * 100) : 0;

        // Dynamic study streak calculation based on sessions completed on consecutive days
        int streak = 0;
        if (!sessions.isEmpty()) {
            java.time.LocalDate lastDate = null;
            for (ExamSession s : sessions) {
                if ("COMPLETED".equals(s.getStatus()) && s.getCompletedAt() != null) {
                    java.time.LocalDate sessionDate = s.getCompletedAt().toLocalDate();
                    if (lastDate == null) {
                        lastDate = sessionDate;
                        streak = 1;
                    } else {
                        long daysBetween = java.time.temporal.ChronoUnit.DAYS.between(sessionDate, lastDate);
                        if (daysBetween == 1) {
                            streak++;
                            lastDate = sessionDate;
                        } else if (daysBetween > 1) {
                            break; // Streak broken
                        }
                    }
                }
            }
        }

        String rank = sp < 100 ? "Novice" : sp < 300 ? "Scholar" : sp < 500 ? "Expert" : "Grandmaster";

        Map<String, Object> stats = new HashMap<>();
        stats.put("name", user.getFullName());
        stats.put("fullName", user.getFullName());
        stats.put("rank", rank);
        stats.put("sp", sp);
        stats.put("streak", streak);
        stats.put("totalExamsTaken", totalExamsTaken);
        stats.put("averageScore", averageScore);

        return stats;
    }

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