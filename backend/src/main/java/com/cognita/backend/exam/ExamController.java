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
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3006", "http://localhost:3007"})
public class ExamController {

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private ExamSessionRepository sessionRepository;

    // 1. Generate an Exam Session
    @GetMapping("/generate")
    public ResponseEntity<List<Question>> generateExam(
            @RequestParam String mode, 
            @RequestParam(required = false) String domain) {
        
        int limit = mode.equals("BLITZ") ? 5 : (mode.equals("MOCK") ? 10 : 5);
        List<Question> questions;
        
        if (domain != null && !domain.isEmpty()) {
            questions = questionRepository.findByDomain(domain);
        } else {
            questions = questionRepository.findAll();
        }
        Collections.shuffle(questions);
        if (questions.size() > limit) {
            questions = questions.subList(0, limit);
        }
        return ResponseEntity.ok(questions);
    }

    // 2. Submit an Exam Session
    @PostMapping("/submit")
    public ResponseEntity<ExamSession> submitSession(@RequestBody ExamSession session) {
        session.setCompletedAt(LocalDateTime.now());
        ExamSession savedSession = sessionRepository.save(session);
        return ResponseEntity.ok(savedSession);
    }

    // 3. Get User Analytics/History
    @GetMapping("/history/{email:.+}")
    public ResponseEntity<List<ExamSession>> getHistory(@PathVariable String email) {
        return ResponseEntity.ok(sessionRepository.findByUserEmailOrderByCompletedAtDesc(email));
    }
}