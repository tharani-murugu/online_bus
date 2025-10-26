import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const TicketBooking = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
    persons: 1
  });

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!form.from || !form.to || !form.date || !form.persons) {
      alert("Please fill all fields");
      return;
    }

    // Navigate to SeatSelection page and pass form data
    navigate("/seat-selection", { state: form });
  };

  return (
    <div style={{
      maxWidth: "500px",
      margin: "50px auto",
      padding: "65px",
      textAlign: "center",
      border: "1px solid #ccc",
      borderRadius: "10px",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)"
    }}>
      <h1>Book Your Bus Ticket</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "30px" }}>
        <input
          type="text"
          name="from"
          placeholder="From"
          value={form.from}
          onChange={handleChange}
          required
          style={{ padding: "10px" }}
        />

        <input
          type="text"
          name="to"
          placeholder="To"
          value={form.to}
          onChange={handleChange}
          required
          style={{ padding: "10px" }}
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
          style={{ padding: "10px" }}
        />

        <input
          type="number"
          name="persons"
          placeholder="Number of Persons"
          min="1"
          value={form.persons}
          onChange={handleChange}
          required
          style={{ padding: "10px" }}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            background: "#004aad",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default TicketBooking;
