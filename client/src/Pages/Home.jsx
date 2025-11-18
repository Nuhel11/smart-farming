// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom"; // import Link for navigation
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to Smart Farming</h1>
        <p>Your AI-powered digital assistant for modern agriculture.</p>
        <p>Find crop recommendations, weather insights, and chatbot support.</p>

        {/* Link to Services page */}
        <Link to="/services" className="cta-btn">
          Get Recommendations
        </Link>
      </div>

      {/* Services Section */}
      <section className="services-section">
        <h2>Our Services</h2>
        <div className="services-cards">
          <div className="service-card">
            <h3>Crop Recommendations</h3>
            <p>Get suggestions on the best crops for your location and weather.</p>
          </div>
          <div className="service-card">
            <h3>Weather Insights</h3>
            <p>Monitor real-time weather to plan your farming activities.</p>
          </div>
          <div className="service-card">
            <h3>Chatbot Support</h3>
            <p>Ask questions and get instant AI-based assistance for farming.</p>
          </div>
        </div>
      </section>
    </div>
  );
}




