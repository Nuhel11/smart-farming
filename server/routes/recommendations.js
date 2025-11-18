// server/routes/recommendationRoutes.js
const express = require("express");
const router = express.Router();
const axios = require("axios");
const Crop = require("../models/Crop");

router.post("/weather", async (req, res) => {
  try {
    const { location } = req.body;

    if (!location || location.trim().length < 2) {
      return res.status(400).json({ message: "Please enter a valid location." });
    }

    // 1️⃣ Get coordinates from OpenWeather Geocoding API
    const geoRes = await axios.get(
      `http://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${process.env.OPENWEATHER_API_KEY}`
    );

    if (!geoRes.data || geoRes.data.length === 0) {
      return res.status(404).json({ message: "Location not found." });
    }

    const { lat, lon } = geoRes.data[0];

    // 2️⃣ Get weather data for selected location
    const weatherRes = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`
    );

    if (!weatherRes.data || !weatherRes.data.main) {
      return res.status(500).json({ message: "Weather data unavailable." });
    }

    const weather = weatherRes.data;

    // 3️⃣ Prepare ML input
    const mlData = {
      N: 50,
      P: 40,
      K: 40,
      ph: 6.5,
      temperature: weather.main.temp,
      humidity: weather.main.humidity,
      rainfall: weather.rain?.["1h"] || 20,
    };

    // 4️⃣ Call Python ML service
    let mlRes;
    try {
      mlRes = await axios.post("http://localhost:8000/predict", mlData);
    } catch (err) {
      return res.status(500).json({ message: "ML model unreachable." });
    }

    if (!mlRes.data || !mlRes.data.crop) {
      return res.status(500).json({ message: "ML model returned no result." });
    }

    const recommendedCrop = mlRes.data.crop;

    // 5️⃣ Fetch crop details from MongoDB
    const cropDetails = await Crop.find({ name: recommendedCrop });

    if (!cropDetails || cropDetails.length === 0) {
      return res.status(404).json({
        message: "Crop details not found in database.",
      });
    }

    res.json({ recommendedCrops: cropDetails });
  } catch (err) {
    console.error("❌ Recommendation Error:", err);
    res.status(500).json({ message: "Server error. Please try again." });
  }
});

module.exports = router;

