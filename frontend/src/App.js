import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddFlight from "./components/AddFlight";
import SearchFlight from "./components/SearchFlight";  // ⭐ ADD THIS
import FlightList from "./components/FlightList";
import BookingPage from "./components/BookingPage";
import BookingConfirmation from "./pages/BookingConfirmation";
import MyBookings from "./components/MyBookings";
import WelcomePage from "./pages/WelcomePage";
import Navbar from "./components/Navbar";
import "./index.css";
import EditBooking from "./components/EditBooking";

function App() {
  return (
    <BrowserRouter>
      <Navbar />   

      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/search" element={<SearchFlight />} />
        <Route path="/add-flight" element={<AddFlight />} />
        <Route path="/flights" element={<FlightList />} />
        <Route path="/mybookings" element={<MyBookings />} />
        <Route path="/book/:id" element={<BookingPage />} />
        <Route path="/booking-confirmation/:id" element={<BookingConfirmation />} />
        <Route path="/edit-booking/:id" element={<EditBooking />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;