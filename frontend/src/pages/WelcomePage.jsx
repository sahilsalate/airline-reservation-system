import React from "react";
import { useNavigate } from "react-router-dom";
import "./WelcomePage.css";

function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="welcome-background">

      {/* 🔥 Offer Slider */}
      <div className="offer-slider">
        <div className="slider-track">
          <div className="slide">🏖 Winter Sale: Flat 25% OFF</div>
          <div className="slide">🧳 Round Trip Offer: Save Extra ₹800</div>
          
          <div className="slide">🌍 International Flights from ₹4999</div>
          <div className="slide">🔥 ₹500 Cashback on UPI Payments</div>
        </div>
      </div>

      {/* 🔥 Main Card */}
      <div className="welcome-card">
        <h1 className="welcome-title">Airline Ticket Booking</h1>
        <p className="welcome-subtitle">
          Book your next flight with comfort, speed, and the best experience.
        </p>

        <button
          className="welcome-btn welcome-btn-green"
          onClick={() => navigate("/add-flight")}
        >
          ✈ Add Flight (Admin)
        </button>

        <button
          className="welcome-btn welcome-btn-primary"
          onClick={() => navigate("/search")}
        >
          🔍 Search Flights
        </button>

        <button
          className="welcome-btn welcome-btn-primary"
          onClick={() => navigate("/flights")}
        >
          🛫 Available Flights
        </button>
      </div>

    </div>
  );
}

export default WelcomePage;