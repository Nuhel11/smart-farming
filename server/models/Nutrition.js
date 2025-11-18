const mongoose = require("mongoose");

const nutritionSchema = new mongoose.Schema({
  cropName: { type: String, required: true, unique: true },
  nitrogen: { type: Number, required: true },
  nitrogenMeasure: { type: String, default: "kg/ha" },
  phosphorus: { type: Number, required: true },
  phosphorusMeasure: { type: String, default: "kg/ha" },
  potassium: { type: Number, required: true },
  potassiumMeasure: { type: String, default: "kg/ha" },
  water: { type: Number, required: true },
  waterMeasure: { type: String, default: "mm" },
  otherNutrients: { type: String },
});

module.exports = mongoose.model("Nutrition", nutritionSchema);

