import React from "react";
import { useNavigate } from "react-router-dom";
import busBanner from "../assets/bus-banner.jpg"; // Your bus image

const Home = () => {
  const navigate = useNavigate();

  const handleBookTicket = () => {
    // Navigate to Signup page
    navigate("/signup");
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "10px",
        lineHeight: "1.7",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      <h1 style={{ marginBottom: "30px", color: "#004aad" }}>
        Welcome to Our Bus Ticket Booking Platform
      </h1>

      <img
        src={busBanner}
        alt="Bus Travel Banner"
        style={{
          width: "100%",
          borderRadius: "10px",
          marginBottom: "30px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        }}
      />

      <p>
        Traveling by bus is convenient and affordable. Book your bus tickets online easily and get instant e-tickets!
      </p>

      {/* Book Ticket Button */}
      <button
        onClick={handleBookTicket}
        style={{
          marginTop: "30px",
          padding: "15px 30px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Book Ticket
      </button>
    </div>
  );
};

export default Home;
