package com.airline.airlinereservation.repository;



import com.airline.airlinereservation.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

// This interface connects the User entity to the database
public interface UserRepository extends JpaRepository<User, Long> {
}