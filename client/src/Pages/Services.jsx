import React, { useState } from "react";
import axios from "axios";
import "./Services.css";
import { Link } from "react-router-dom";

export default function Services() {
  const [recommendations, setRecommendations] = useState([]);
  const [weather, setWeather] = useState("");
  const [chatMessage, setChatMessage] = useState("");
  const [chatResponse, setChatResponse] = useState("");

  // Crop Recommendations
  const getRecommendations = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/recommendations/weather",
        { location: "your-location-here" }
      );
      setRecommendations(response.data.recommendedCrops || []);
    } catch (error) {
      console.error(error);
      alert("Error fetching crop recommendations");
    }
  };

  // Weather Forecasting
  const getWeather = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/weather?city=your-location-here"
      );
      setWeather(response.data.weather || "Weather data unavailable");
    } catch (error) {
      console.error(error);
      alert("Error fetching weather data");
    }
  };

  // Chatbot
  const handleChat = async () => {
    try {
      const response = await axios.post("http://localhost:5000/api/chatbot", {
        message: chatMessage,
      });
      setChatResponse(response.data.reply || "No response from chatbot");
      setChatMessage("");
    } catch (error) {
      console.error(error);
      alert("Error sending message to chatbot");
    }
  };

  return (
    <div className="services-container">
      <h1>Our Services</h1>
      <div className="services-cards">
        {/* Crop Recommendations */}
        <div className="service-card">
          <h3>Crop Recommendations</h3>
          <p>Get suggestions for the best crops based on your location and weather conditions.</p>
          <Link to="/croprecommendation">
            <button onClick={getRecommendations}>Get Recommendations</button>
          </Link>
          {recommendations.length > 0 && (
            <ul>
              {recommendations.map((crop, index) => (
                <li key={index}>{crop.name || crop}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Weather Forecasting */}
        <div className="service-card">
          <h3>Weather Forecasting</h3>
          <p>Check the current weather to plan your farming activities effectively.</p>
          <button onClick={getWeather}>Check Weather</button>
          {weather && <p>{JSON.stringify(weather)}</p>}
        </div>

        {/* Crop Nutrition */}
        <div className="service-card">
          <h3>Crop Nutrition</h3>
          <p>Check nutrient requirements for your crops including measures.</p>
          <Link to="/nutrition">
            <button>Check Nutrition</button>
          </Link>
        </div>

        {/* Chatbot */}
        <div className="service-card">
          <h3>Chatbot Support</h3>
          <p>Ask questions and get instant AI-based farming advice.</p>
          <input
            type="text"
            placeholder="Ask a question..."
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
          />
          <button onClick={handleChat}>Send</button>
          {chatResponse && <p className="chat-response">{chatResponse}</p>}
        </div>
      </div>
    </div>
  );
}
