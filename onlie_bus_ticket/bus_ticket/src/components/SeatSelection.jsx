import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const SeatSelection = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get booking info from previous page safely
  const { from = "", to = "", date = "", persons = 1 } = location.state || {};

  const [selectedSeats, setSelectedSeats] = useState([]);

  // Create an array of 40 seats (1 to 40)
  const seats = Array.from({ length: 40 }, (_, i) => i + 1);

  const toggleSeat = (seatNumber) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((seat) => seat !== seatNumber));
    } else if (selectedSeats.length < persons) {
      setSelectedSeats([...selectedSeats, seatNumber]);
    } else {
      alert(`You can select only ${persons} seat(s)!`);
    }
  };

  const handleConfirmBooking = () => {
    if (selectedSeats.length !== persons) {
      alert(`Please select ${persons} seat(s) before proceeding.`);
      return;
    }

    // Navigate to PayNow page with all booking details
    navigate("/PayNow", {
      state: {
        from,
        to,
        date,
        persons,
        selectedSeats,
      },
    });
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Seat Selection</h1> {/* Removed emoji for PDF compatibility */}
      <p><strong>From:</strong> {from}</p>
      <p><strong>To:</strong> {to}</p>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Number of Persons:</strong> {persons}</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
          gap: "10px",
          justifyContent: "center",
          maxWidth: "500px",
          margin: "30px auto",
        }}
      >
        {seats.map((seat) => (
          <button
            key={seat}
            onClick={() => toggleSeat(seat)}
            style={{
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
              backgroundColor: selectedSeats.includes(seat)
                ? "#28a745"
                : "#f8f9fa",
              color: selectedSeats.includes(seat) ? "#fff" : "#000",
              cursor: "pointer",
            }}
          >
            {seat}
          </button>
        ))}
      </div>

      <p style={{ fontWeight: "bold", marginTop: "20px" }}>
        Selected Seats: {selectedSeats.join(", ") || "None"}
      </p>

      <div style={{ marginTop: "30px" }}>
        <button
          onClick={handleConfirmBooking}
          style={{
            margin: "10px",
            padding: "12px 20px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Confirm Booking
        </button>

        <button
          onClick={() =>
            navigate("/ticket-booking", {
              state: { from, to, date, persons },
            })
          }
          style={{
            margin: "10px",
            padding: "12px 20px",
            backgroundColor: "#dc3545",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default SeatSelection;
