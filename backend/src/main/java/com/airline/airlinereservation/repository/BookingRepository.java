package com.airline.airlinereservation.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.airline.airlinereservation.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {
	List<Booking> findByEmail(String email);
	List<Booking> findByFlightId(Long flightId);
}

