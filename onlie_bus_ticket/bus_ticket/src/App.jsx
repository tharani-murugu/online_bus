import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TicketBooking from "./components/TicketBooking";
import Login from "./components/Login";
import Signup from "./components/Signup";
import About from "./components/About";
import Home from "./components/Home";
import SeatSelection from "./components/SeatSelection";
import PayNow from "./components/PayNow";





function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ticket-booking" element={<TicketBooking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/seat-selection" element={<SeatSelection />} />
        <Route path="/paynow" element={<PayNow/>} />

        
      </Routes>
      <Footer />
    </>
  );
}

export default App;
