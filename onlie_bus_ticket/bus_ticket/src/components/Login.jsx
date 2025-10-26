import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate(); // Initialize navigate

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Example: simple login check (replace with real authentication later)
    if(form.email && form.password) {
      // Redirect to TicketBooking page
       navigate("/ticket-booking");
    } else {
      alert("Please enter valid email and password");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", background: "#f0f4ff", borderRadius: "10px",marginBottom:"300px" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />
        <button
          type="submit"
          style={{ width: "100%", padding: "10px", background: "#004aad", color: "white", border: "none", cursor: "pointer", }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
