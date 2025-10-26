import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

const PayNow = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Safely get booking data from previous page
  const bookingData = location.state || {};

  const {
    from = "",
    to = "",
    date = "",
    persons = 1,
    selectedSeats = [],
  } = bookingData;

  // Prevent direct page visit without booking data
  useEffect(() => {
    if (!from || !to || !date) {
      alert("Please fill in booking details first!");
      navigate("/ticket-booking");
    }
  }, [from, to, date, navigate]);

  const handlePayment = () => {
    alert("✅ Payment Successful! Your ticket is downloading...");
    generatePDF();
  };

  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("🚌 Online Bus Ticket", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.text(`From: ${from}`, 20, 40);
    doc.text(`To: ${to}`, 20, 50);
    doc.text(`Date: ${date}`, 20, 60);
    doc.text(`Seats: ${selectedSeats.join(", ")}`, 20, 70);
    doc.text(`Persons: ${persons}`, 20, 80);
    doc.text(`Total Amount: ₹${selectedSeats.length * 500}`, 20, 90);
    doc.text("Status: ✅ Paid", 20, 100);
    doc.text("Thank you for booking with us!", 20, 120);
    doc.text("Have a safe and pleasant journey!", 20, 130);

    doc.save("BusTicket.pdf");
  };

  return (
    <div style={{ textAlign: "center", padding: "40px", minHeight: "80vh" }}>
      <h1>💳 Payment Page</h1>

      <div
        style={{
          backgroundColor: "#f0f4ff",
          padding: "25px",
          margin: "30px auto",
          borderRadius: "10px",
          width: "400px",
          textAlign: "left",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          lineHeight: "1.8",
        }}
      >
        <p><strong>From:</strong> {from}</p>
        <p><strong>To:</strong> {to}</p>
        <p><strong>Date:</strong> {date}</p>
        <p><strong>Seats:</strong> {selectedSeats.join(", ") || "Not selected"}</p>
        <p><strong>Persons:</strong> {persons}</p>
        <p>
          <strong>Total Amount:</strong> ₹
          {selectedSeats.length > 0 ? selectedSeats.length * 500 : 0}
        </p>
      </div>

      <div>
        <button
          onClick={handlePayment}
          style={{
            margin: "10px",
            padding: "12px 20px",
            backgroundColor: "#28a745",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Pay Now & Download Ticket
        </button>

        <button
          onClick={() =>
            navigate("/seat-selection", {
              state: { from, to, date, persons },
            })
          }
          style={{
            margin: "10px",
            padding: "12px 20px",
            backgroundColor: "#ffc107",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Edit Seats
        </button>

        <button
          onClick={() => navigate("/ticket-booking")}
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

export default PayNow;
