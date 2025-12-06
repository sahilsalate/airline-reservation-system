import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MyBookings.css";
import { useNavigate } from "react-router-dom";


function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:9090/api/bookings")
      .then(res => setBookings(res.data))
      .catch(() => setBookings([]));
  }, []);

  const deleteBooking = (id) => {
    if (window.confirm("Delete this booking?")) {
      axios
        .delete(`http://localhost:9090/api/bookings/${id}`)
        .then(() => setBookings(bookings.filter(b => b.id !== id)));
    }
  };

  return (
    <div className="booking-background">

      <div className="booking-container">

        <h4 className="booking-title d-flex align-items-center justify-content-center mb-4">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZfrs6uF6jzeTKH6c9yI9eY95gJprVL3XGlQ&s"
            alt="plane"
            style={{ width: "80px", marginRight: "10px" }}
          />
          My Bookings
        </h4>

        <div className="booking-table">
          <div className="table-responsive">
            <table className="table table-hover text-center text-white">
              <thead>
                <tr>
                  <th>Number</th>
                  
                  <th>Passenger</th>
                  <th>Flight</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Seats</th>
                  <th>Total Price (₹)</th>
                  <th>Date</th>
                  <th>Action</th>
                  <th>Update</th>
                </tr>
              </thead>

              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-3 text-white">
                      No Bookings Found
                    </td>
                  </tr>
                ) : (
                  bookings.map((b,index) => (
                    <tr key={b.id}>
                      <td>{index+1}</td>
                      <td>{b.passengerName}</td>
                      <td>{b.flightName}</td>
                      <td>{b.source}</td>
                      <td>{b.destination}</td>
                      <td>{b.numberOfPassengers}</td>
                      <td>₹{b.price}</td>
                      <td>{b.bookingDate}</td>

                      <td>
                        <button
                          onClick={() => deleteBooking(b.id)}
                          className="btn btn-danger btn-sm"
                        >
                          Delete
                        </button>
                      </td>
                      <td>
  <button
    className="btn btn-warning btn-sm"
    onClick={() => navigate(`/edit-booking/${b.id}`)}
  >
    Edit
  </button>
</td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>
        </div>

      </div>

    </div>
  );
}

export default MyBookings;