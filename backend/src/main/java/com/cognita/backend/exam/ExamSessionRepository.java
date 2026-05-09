package com.cognita.backend.exam;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ExamSessionRepository extends JpaRepository<ExamSession, Long> {
    List<ExamSession> findByUserEmailOrderByCompletedAtDesc(String userEmail);
}