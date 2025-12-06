import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function BookingConfirmation() { 
  const { id } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:9090/api/bookings/${id}`)
      .then((res) => res.json())
      .then((data) => setBooking(data));
  }, [id]);

  if (!booking) return <h2>Loading Booking Details...</h2>;

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "auto" }}>
      <h2 style={{ color: "green", textAlign: "center" }}>Booking Confirmed ✔</h2>

      {/* BOOKING DETAILS BOX WITH BACKGROUND IMAGE */}
      <div
        style={{
          padding: "25px",
          borderRadius: "12px",
          marginTop: "20px",
          border: "1px solid rgba(232, 222, 222, 0.81)",

          backgroundImage: "url(data:image/jpeg;base64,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)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",

          backgroundColor: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          
         
          boxShadow: "0 4px 15px rgba(248, 236, 236, 0.93)",
        }}
      >
        <h3>Booking Details</h3>
        <p><strong>Booking ID:</strong> {booking.id}</p>
        <p><strong>Passenger Name:</strong> {booking.passengerName}</p>
        <p><strong>Email:</strong> {booking.email}</p>
        <p><strong>Phone:</strong> {booking.phone}</p>

        <h3 className="mt-3">Flight Information</h3>
        <p><strong>Flight:</strong> {booking.flightName}</p>
        <p><strong>From:</strong> {booking.source}</p>
        <p><strong>To:</strong> {booking.destination}</p>
        <p><strong>Price per seat:</strong> ₹{booking.price}</p>
        <p><strong>Seat Number:</strong> {booking.seatNumber}</p>

        <h3 className="mt-3">Other Info</h3>
        <p><strong>Seats:</strong> {booking.numberOfPassengers}</p>
        <p><strong>Total Amount:</strong> ₹{booking.price * booking.numberOfPassengers}</p>
        <p><strong>Booking Date:</strong> {booking.bookingDate}</p>
        <p><strong>Status:</strong> {booking.paymentStatus}</p>
      </div>

      <button
        onClick={() => window.print()}
        style={{ width: "100%", marginTop: "20px", padding: "12px", background: "green", color: "white" }}
      >
        Download Ticket (PDF)
      </button>
    </div>
  );
}

export default BookingConfirmation;