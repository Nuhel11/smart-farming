import mongoose from "mongoose";
import dotenv from "dotenv";
import Nutrition from "./models/Nutrition.js";

dotenv.config();

const nutritions = [
  {
    cropName: "wheat",
    nitrogen: 120,
    nitrogenMeasure: "kg/ha",
    phosphorus: 60,
    phosphorusMeasure: "kg/ha",
    potassium: 40,
    potassiumMeasure: "kg/ha",
    water: 500,
    waterMeasure: "mm",
  },
  {
    cropName: "rice",
    nitrogen: 150,
    nitrogenMeasure: "kg/ha",
    phosphorus: 70,
    phosphorusMeasure: "kg/ha",
    potassium: 50,
    potassiumMeasure: "kg/ha",
    water: 1200,
    waterMeasure: "mm",
  },
  {
    cropName: "maize",
    nitrogen: 100,
    nitrogenMeasure: "kg/ha",
    phosphorus: 50,
    phosphorusMeasure: "kg/ha",
    potassium: 40,
    potassiumMeasure: "kg/ha",
    water: 600,
    waterMeasure: "mm",
  },
];


const seedNutrition = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected ✅");

    await Nutrition.deleteMany({});
    console.log("Old nutrition data deleted");

    await Nutrition.insertMany(nutritions);
    console.log("Sample nutrition data added ✅");

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (err) {
    console.error(err);
  }
};

seedNutrition();
