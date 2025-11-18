const mongoose = require("mongoose");

const cropSchema = new mongoose.Schema({
  name: { type: String, required: true },
  minTemperature: { type: Number, required: true },
  maxTemperature: { type: Number, required: true },
  minRainfall: { type: Number, required: true },
  maxRainfall: { type: Number, required: true },
  season: { type: String, required: true },
  temperature: { type: String }, // optional, e.g., "10-25°C"
  rainfall: { type: String },    // optional, e.g., "50-200mm"
});

module.exports = mongoose.model("Crop", cropSchema);

