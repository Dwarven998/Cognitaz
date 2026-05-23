package com.cognita.backend.exam;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/exam")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3006", "http://localhost:3007", "https://cognitaz-4.onrender.com"})
public class ExamController {

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private ExamSessionRepository sessionRepository;

    // 1. Generate an Exam Session matching SDD Blueprint quotas
    @GetMapping("/generate")
    public ResponseEntity<List<Question>> generateExam(
            @RequestParam String mode, 
            @RequestParam(required = false) String domain) {
        
        // Dynamic limits based on exam constraints
        int limit = mode.equalsIgnoreCase("BLITZ") ? 5 : 
                   (mode.equalsIgnoreCase("MOCK") ? 60 : 15); // DOMAIN_FOCUS gets 15
                   
        List<Question> questions;
        
        // Filter by domain if in DOMAIN_FOCUS mode
        if (domain != null && !domain.isEmpty() && mode.equalsIgnoreCase("DOMAIN_FOCUS")) {
            questions = questionRepository.findByDomain(domain);
        } else {
            questions = questionRepository.findAll();
        }
        
        // Shuffle to ensure freshness (in lieu of a full freshness engine for now)
        Collections.shuffle(questions);
        if (questions.size() > limit) {
            questions = questions.subList(0, limit);
        }
        return ResponseEntity.ok(questions);
    }

    // 2. Submit an Exam Session (Enforcing server-authoritative submission)
    @PostMapping("/submit")
    public ResponseEntity<ExamSession> submitSession(@RequestBody ExamSession session) {
        if (session.getStartedAt() == null) {
            session.setStartedAt(LocalDateTime.now()); // Fallback if client doesn't send
        }
        
        // Mark completion state
        session.setCompletedAt(LocalDateTime.now());
        
        // If anti-cheat triggered on client, they might send "DISCARDED". Otherwise, "COMPLETED"
        if (session.getStatus() == null || !session.getStatus().equals("DISCARDED")) {
            session.setStatus("COMPLETED");
        }
        
        ExamSession savedSession = sessionRepository.save(session);
        return ResponseEntity.ok(savedSession);
    }

    // 3. Get User Analytics/History
    @GetMapping("/history/{email:.+}")
    public ResponseEntity<List<ExamSession>> getHistory(@PathVariable String email) {
        return ResponseEntity.ok(sessionRepository.findByUserEmailOrderByCompletedAtDesc(email));
    }
}