import { useState } from "react";
import axios from "axios";
import "./Nutrition.css";

export default function Nutrition() {
  const [crop, setCrop] = useState("");
  const [nutrition, setNutrition] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getNutrition = async () => {
    if (!crop.trim()) return;
    setLoading(true);
    setError("");
    setNutrition(null);

    try {
      const res = await axios.post("http://localhost:5000/api/nutrition", {
        cropName: crop,
      });
      setNutrition(res.data.nutrition);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch nutrition data");
    }
    setLoading(false);
  };

  return (
    <div className="nutrition-page">
      <h2>🌿 Crop Nutrition Calculator</h2>
      <p>Enter a crop name to see its nutrient requirements.</p>

      <div className="input-row">
        <input
          type="text"
          placeholder="Enter crop name..."
          value={crop}
          onChange={(e) => setCrop(e.target.value)}
        />
        <button onClick={getNutrition}>Get Nutrition</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {nutrition && (
        <div className="nutrition-result">
          <h3>{crop.toUpperCase()}</h3>
          <p>🌱 Nitrogen: {nutrition.nitrogen} kg/ha</p>
          <p>🌱 Phosphorus: {nutrition.phosphorus} kg/ha</p>
          <p>🌱 Potassium: {nutrition.potassium} kg/ha</p>
          <p>💧 Water requirement: {nutrition.water} mm</p>
          {nutrition.otherNutrients && <p>Other: {nutrition.otherNutrients}</p>}
        </div>
      )}
    </div>
  );
}
