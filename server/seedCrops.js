const mongoose = require("mongoose");
const Crop = require("./models/crop");

mongoose.connect("mongodb://localhost:27017/smart-farm", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const crops = [
  {
    name: "Wheat",
    minTemperature: 10,
    maxTemperature: 25,
    minRainfall: 50,
    maxRainfall: 200,
    season: "Winter",
    temperature: "10-25°C",
    rainfall: "50-200mm",
  },
  {
    name: "Rice",
    minTemperature: 20,
    maxTemperature: 35,
    minRainfall: 100,
    maxRainfall: 300,
    season: "Monsoon",
    temperature: "20-35°C",
    rainfall: "100-300mm",
  },
  {
    name: "Barley",
    minTemperature: 15,
    maxTemperature: 25,
    minRainfall: 40,
    maxRainfall: 150,
    season: "Winter",
    temperature: "15-25°C",
    rainfall: "40-150mm",
  },
];

async function seed() {
  await Crop.deleteMany({});
  await Crop.insertMany(crops);
  console.log("Crops seeded successfully");
  mongoose.connection.close();
}

seed();
