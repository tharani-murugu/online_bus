import React from "react";

const About = () => {
  return (
    <div style={{ maxWidth: "900px", margin: "50px auto", padding: "20px", background: "#f0f4ff", borderRadius: "10px", lineHeight: "1.6", fontFamily: "Arial, sans-serif" }}>
      
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>About Our Bus Booking System</h1>

      <img 
        src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?fit=crop&w=900&q=80" 
        alt="Bus Travel" 
        style={{ width: "100%", borderRadius: "10px", marginBottom: "30px" }}
      />

      <p>
        In today's fast-paced world, convenience and efficiency are paramount. Our online bus ticket booking system aims to provide travelers with a seamless experience, offering easy access to schedules, bookings, and customer support—all from the comfort of their devices.
      </p>

      <h2>Our Mission</h2>
      <p>
        Our mission is to simplify the bus travel experience by offering real-time schedules, secure bookings, and reliable customer support. Travelers can now plan their journey effortlessly and enjoy a stress-free experience.
      </p>

      <h2>Features</h2>
      <ul>
        <li><b>User-Friendly Interface:</b> Booking a ticket is just a few clicks away with our intuitive design.</li>
        <li><b>Multiple Payment Options:</b> Pay via credit/debit cards, net banking, or mobile wallets securely.</li>
        <li><b>Real-Time Updates:</b> Stay informed with live updates on bus schedules, delays, and cancellations.</li>
        <li><b>Customer Support:</b> Our dedicated support team is available 24/7 to assist you.</li>
      </ul>

      <h2>How It Works</h2>
      <ol>
        <li><b>Search:</b> Enter departure, arrival locations, and travel date.</li>
        <li><b>Select:</b> Browse available buses and pick the one that suits you.</li>
        <li><b>Book:</b> Provide passenger details and complete the payment.</li>
        <li><b>Travel:</b> Receive your e-ticket and enjoy your journey.</li>
      </ol>

      <h2>Our Journey</h2>
      <p>
        From humble beginnings, we have grown into a trusted platform for bus travelers. Our commitment to innovation and customer satisfaction drives us to continually improve our services and expand our network.
      </p>

      <h2>Technology Behind the Platform</h2>
      <p>
        Our system is built using modern technologies to ensure reliability and scalability. We use React.js for the frontend, Node.js for backend operations, MongoDB for database storage, and secure payment gateways for transactions.
      </p>

      <h2>Security Measures</h2>
      <p>
        We prioritize user safety with data encryption, secure payments, and strict privacy policies.
      </p>

      <h2>Customer Testimonials</h2>
      <p><i>"Booking my bus ticket was so easy, and the customer support was excellent!" – Anjali, Chennai</i></p>
      <p><i>"I love the real-time updates; they keep me informed about my bus status." – Ravi, Bangalore</i></p>

      <h2>Future Plans</h2>
      <p>
        We plan to expand our bus operator network, introduce mobile apps for iOS and Android, and implement AI-based recommendations for personalized travel options.
      </p>

      <h2>Contact Us</h2>
      <p>
        Email: support@busbooking.com<br/>
        Phone: +91 123 456 7890<br/>
        Address: 123, Travel Lane, Chennai, Tamil Nadu
      </p>

      <img 
        src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?fit=crop&w=900&q=80" 
        alt="Bus Travel Illustration" 
        style={{ width: "100%", borderRadius: "10px", marginTop: "30px" }}
      />
    </div>
  );
};

export default About;
