import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">AirLine Ticket Booking</div>

     <ul className="nav-links">
  <li><Link to="/">Home</Link></li>
  <li><Link to="/add-flight">Add Flight</Link></li>
  <li><Link to="/search">Search Flights</Link></li>
  <li><Link to="/flights">Available Flights</Link></li>
 
  <li><Link to="/mybookings">Book Ticket Report</Link></li>
</ul> 

      <div className="admin">Hi, Admin ▾</div>
    </nav>
  );
}

export default Navbar;