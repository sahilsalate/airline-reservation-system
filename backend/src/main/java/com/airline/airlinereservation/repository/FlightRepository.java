package com.airline.airlinereservation.repository;



import com.airline.airlinereservation.entity.Flight;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FlightRepository extends JpaRepository<Flight, Long> {
}