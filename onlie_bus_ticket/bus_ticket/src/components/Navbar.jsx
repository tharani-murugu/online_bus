import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 50px",
      background: "#004aad",
      color: "white",
      width: "100%",
      flexWrap: "wrap"
    }}>
      <h2 style={{ margin: 0 }}>Bus Booking</h2>
      <ul style={{
        listStyle: "none",
        display: "flex",
        gap: "30px",
        margin: 0,
        padding: 0
      }}>
        <li><Link style={{ color: "white", textDecoration: "none", fontWeight: "bold" }} to="/">Home</Link></li>
        <li><Link style={{ color: "white", textDecoration: "none", fontWeight: "bold" }} to="/about">About</Link></li>
        <li><Link style={{ color: "white", textDecoration: "none", fontWeight: "bold" }} to="/login">Login</Link></li>
        <li><Link style={{ color: "white", textDecoration: "none", fontWeight: "bold" }} to="/signup">Signup</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
