package com.cognita.backend.core;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

public interface UserRepository extends JpaRepository<User, Long> {
    
    // Projection for login/auth (excludes BLOB)
    interface UserAuthProjection {
        Long getId();
        String getEmail();
        String getPassword();
        String getFullName();
    }

    // Projection for profile display (excludes BLOB)
    interface UserProfileProjection {
        Long getId();
        String getEmail();
        String getFullName();
    }

    // For login (excludes BLOB)
    @Query("SELECT u.id as id, u.email as email, u.password as password, u.fullName as fullName FROM User u WHERE u.email = :email")
    Optional<UserAuthProjection> findByEmailForAuth(@Param("email") String email);

    // For profile name/email only (excludes BLOB — safe for general use)
    @Query("SELECT u.id as id, u.email as email, u.fullName as fullName FROM User u WHERE u.email = :email")
    Optional<UserProfileProjection> findProfileByEmail(@Param("email") String email);

    // For full profile with photo (includes BLOB — use only when photo is needed)
    Optional<User> findByEmail(String email);

    // Update profile name without loading BLOB
    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.fullName = :newFullName WHERE u.email = :email")
    void updateFullName(@Param("email") String email, @Param("newFullName") String newFullName);

    // Update password without loading BLOB
    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.password = :newPassword WHERE u.email = :email")
    void updatePasswordByEmail(@Param("email") String email, @Param("newPassword") String newPassword);

    // Update profile photo without loading other fields
    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.profilePhoto = :photo WHERE u.email = :email")
    void updateProfilePhoto(@Param("email") String email, @Param("photo") byte[] photo);
}