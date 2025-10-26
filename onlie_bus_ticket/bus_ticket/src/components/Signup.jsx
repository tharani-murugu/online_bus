import React, { useState } from "react";

function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Show alert
    alert("Signup successful!");

    // Clear input fields by resetting state
    setForm({ name: "", email: "", password: "" });
  };
 
  return (
    <div >
        <h1 style={{ textAlign: "center", marginBottom: "20px", paddingTop:"30px" }}>Create Your Account</h1>

        <p style={{ textAlign: "center", marginBottom: "20px" }}>
          Welcome! By creating an account on our Bus Ticket Booking platform, you unlock a faster,<br /> safer, and more convenient way to book bus tickets.
        </p>
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", background: "#f0f4ff", borderRadius: "10px" }}>
      
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />
         <div style={{
            display: "flex",
            flexDirection: "column",
            minHeight: "1vh"
    }}></div>
         <div style={{
            flex: 1,
            maxWidth: "500px",
            padding: "20px",
            lineHeight: "1.6",
            fontFamily: "Arial, sans-serif"
      }}></div>
        <button
          type="submit"
          style={{ width: "100%", padding: "10px", background: "#004aad", color: "white", border: "none", cursor: "pointer",marginBottom:"25px" }}
        >
          Signup
        </button>
      </form>
    </div>
    </div>
  );
}

export default Signup;
