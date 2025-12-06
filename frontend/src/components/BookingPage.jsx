import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getFlightById } from "../services/flightService";
import axios from "axios";
import "./BookingPage.css";  // <<--- ADD THIS

function BookingPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [flight, setFlight] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [seats, setSeats] = useState(1);

  useEffect(() => {
    getFlightById(id)
      .then((res) => setFlight(res.data))
      .catch(() => setFlight(null));
  }, [id]);

  if (!flight) return <h3>Loading flight details...</h3>;

  const totalPrice = seats * flight.price;

  const handleBooking = async () => {
    if (!name || !email || !phone) {
      alert("Please fill all passenger details");
      return;
    }

    const booking = {
      passengerName: name,
      email: email,
      phone: phone,
      numberOfPassengers: seats,
      flightName: flight.flightName,
      source: flight.source,
      destination: flight.destination,
      price: flight.price,
      flightId: flight.id,
    };

    try {
      const response = await axios.post(
        "http://localhost:9090/api/bookings",
        booking
      );

      navigate(`/booking-confirmation/${response.data.id}`);
    } catch (err) {
      console.error(err);
      alert("Booking failed!");
    }
  };

  return (
    <div
      className="booking-bg"
      style={{
        backgroundImage: "url(data:image/jpeg;base64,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)", // Change to your image
      }}
    >
      <div className="glass-card">
        <h2 className="glass-title">Book Flight</h2>

        {/* Flight Information */}
        <div className="glass-section">
          <h3 className="section-title">Flight Information</h3>
          <p><strong>Airline:</strong> {flight.flightName}</p>
          <p><strong>From:</strong> {flight.source}</p>
          <p><strong>To:</strong> {flight.destination}</p>
          <p><strong>Price:</strong> ₹{flight.price}</p>
        </div>

        {/* Passenger Form */}
        <div className="glass-section">
          <h3 className="section-title">Passenger Details</h3>

          <label>Name</label>
          <input
            type="text"
            className="form-control mb-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email</label>
          <input
            type="email"
            className="form-control mb-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Phone</label>
          <input
            type="text"
            className="form-control mb-2"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <label>No. of Seats</label>
          <input
            type="number"
            min="1"
            className="form-control mb-3"
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
          />

          <h4>Total Price: ₹{totalPrice}</h4>
        </div>

        <button className="submit-btn" onClick={handleBooking}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default BookingPage;