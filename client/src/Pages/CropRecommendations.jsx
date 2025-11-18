import { useState } from "react";
import axios from "axios";
import "./CropRecommendations.css";

export default function CropRecommendations() {
  const [location, setLocation] = useState("");
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [noResults, setNoResults] = useState(false); // new state for empty results

  const getRecommendations = async () => {
    setErrorMsg("");
    setNoResults(false);

    const trimmedLocation = location.trim();
    if (!trimmedLocation) {
      setErrorMsg("Please enter a valid location.");
      return;
    }

    setLoading(true);
    setCrops([]); // clear previous results before new search

    try {
      const res = await axios.post(
        "http://localhost:5000/api/recommendations/weather",
        { location: trimmedLocation }
      );

      const recommendedCrops = res.data.recommendedCrops || [];
      if (recommendedCrops.length === 0) {
        setNoResults(true);
      } else {
        setCrops(
          recommendedCrops.map(({ name, temperature, rainfall, season }) => ({
            name,
            temperature,
            rainfall,
            season,
          }))
        );
      }
    } catch (error) {
      console.error("API Error:", error);
      setCrops([]);
      setErrorMsg(
        error.response?.data?.message ||
          error.message ||
          "Unable to fetch recommendations. Try again."
      );
    }

    setLoading(false);
  };

  return (
    <div className="crop-page">
      <div className="crop-box">
        <h2>🌾 Crop Recommendations</h2>
        <p>Enter your location and get AI-powered crop suggestions.</p>

        {/* Input Section */}
        <div className="input-row">
          <input
            type="text"
            placeholder="Enter your city or location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && getRecommendations()}
          />

          <button onClick={getRecommendations} disabled={loading}>
            {loading ? "Searching..." : "Get Crops"}
          </button>
        </div>

        {/* Error Message */}
        {!loading && errorMsg && <p className="error">{errorMsg}</p>}

        {/* No Results Message */}
        {!loading && noResults && (
          <p className="info">No recommendations found for this location.</p>
        )}

        {/* Loading Spinner */}
        {loading && <p className="loading">🔄 Fetching recommendations...</p>}

        {/* Results Section */}
        <div className="crop-results">
          {crops.map((crop, index) => (
            <div className="crop-card" key={index}>
              <h3>{crop.name}</h3>
              <p>
                <strong>Temperature:</strong> {crop.temperature}
              </p>
              <p>
                <strong>Rainfall:</strong> {crop.rainfall}
              </p>
              <p>
                <strong>Season:</strong> {crop.season}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
