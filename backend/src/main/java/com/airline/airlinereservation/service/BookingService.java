package com.airline.airlinereservation.service;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.airline.airlinereservation.entity.Booking;
import com.airline.airlinereservation.repository.BookingRepository;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    public Booking saveBooking(Booking booking) {

        // set auto date and status
        booking.setBookingDate(LocalDate.now());
        booking.setPaymentStatus("Confirmed");

        // ⭐ Assign automatic seat numbers here
        String seatNumbers = assignSeatNumbers(
                booking.getFlightId(),
                booking.getNumberOfPassengers()
        );

        booking.setSeatNumber(seatNumbers);

        return bookingRepository.save(booking);
    }
    public Booking updateBooking(Long id, Booking newBooking) {
        Booking existingBooking = bookingRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Booking not found"));

        existingBooking.setPassengerName(newBooking.getPassengerName());
        existingBooking.setEmail(newBooking.getEmail());
        existingBooking.setNumberOfPassengers(newBooking.getNumberOfPassengers());
        existingBooking.setSource(newBooking.getSource());
        existingBooking.setDestination(newBooking.getDestination());
        existingBooking.setPrice(newBooking.getPrice());
        existingBooking.setBookingDate(newBooking.getBookingDate());

        return bookingRepository.save(existingBooking);
    }

    // ==========================
    //       AUTO SEATING LOGIC
    // ==========================

    private String assignSeatNumbers(Long flightId, int seatsNeeded) {

        // get all existing bookings for that flight
        List<Booking> existingBookings = bookingRepository.findByFlightId(flightId);

        // collect seats already booked
        Set<String> occupiedSeats = new HashSet<>();

        for (Booking b : existingBookings) {
            if (b.getSeatNumber() != null) {
                String[] parts = b.getSeatNumber().split(",");
                for (String p : parts) {
                    occupiedSeats.add(p.trim().toUpperCase());
                }
            }
        }

        // row numbers 1 to 60, seats A-F (you can change this later)
        char[] seatLetters = {'A','B','C','D','E','F'};
        int maxRows = 60;

        List<String> assigned = new ArrayList<>();

        // find available seats
        outerLoop:
        for (int row = 1; row <= maxRows; row++) {
            for (char letter : seatLetters) {
                String seat = row + String.valueOf(letter);

                if (!occupiedSeats.contains(seat)) {
                    assigned.add(seat);
                    occupiedSeats.add(seat);

                    if (assigned.size() == seatsNeeded) {
                        break outerLoop;
                    }
                }
            }
        }

        // in case the plane is full
        if (assigned.size() < seatsNeeded) {
            throw new RuntimeException("Not enough seats available for this flight.");
        }

        // return something like "12A, 12B"
        return assigned.stream().collect(Collectors.joining(", "));
    }



    // ===========================
    //       OTHER METHODS
    // ===========================

    public List<Booking> getBookingsByEmail(String email) {
        return bookingRepository.findByEmail(email);
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id).orElse(null);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public void deleteBooking(Long id) {
        bookingRepository.deleteById(id);
    }
}