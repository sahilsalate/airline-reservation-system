import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./EditBooking.css";

function EditBooking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState({
    passengerName: "",
    email: "",
    numberOfPassengers: "",
    source: "",
    destination: "",
    price: ""
  });

  // Load existing booking
  useEffect(() => {
    axios.get(`http://localhost:9090/api/bookings/${id}`)
      .then(res => setBooking(res.data));
  }, [id]);

  const handleChange = (e) => {
    setBooking({ ...booking, [e.target.name]: e.target.value });
  };

  const updateBooking = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:9090/api/bookings/${id}`, booking)
      .then(() => {
        alert("Booking Updated Successfully!");
        navigate("/my-bookings");
      });
  };

  return (
    <div className="editbooking-background">

      <div className="editbooking-container">

        <h3 className="editbooking-title">
          <img
            src="data:image/jpeg;base64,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"
            alt="plane"
            style={{ width: "60px", marginRight: "10px" }}
          />
          Edit Booking
        </h3>

        <div className="editbooking-form-box">
          
          <form onSubmit={updateBooking}>
            
            <label>Passenger Name</label>
            <input
              name="passengerName"
              value={booking.passengerName}
              onChange={handleChange}
              className="form-control form-input"
            />

            <label>Email (cannot edit)</label>
            <input
              name="email"
              value={booking.email}
              readOnly
              className="form-control form-input readonly"
            />

            <label>Seats</label>
            <input
              type="number"
              name="numberOfPassengers"
              value={booking.numberOfPassengers}
              onChange={handleChange}
              className="form-control form-input"
            />

            <label>Source</label>
            <input
              name="source"
              value={booking.source}
              onChange={handleChange}
              className="form-control form-input"
            />

            <label>Destination</label>
            <input
              name="destination"
              value={booking.destination}
              onChange={handleChange}
              className="form-control form-input"
            />

            <label>Total Price</label>
            <input
              name="price"
              value={booking.price}
              onChange={handleChange}
              className="form-control form-input"
            />

            <button className="btn-save">Update Booking</button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default EditBooking;