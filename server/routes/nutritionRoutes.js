const express = require("express");
const Nutrition = require("../models/Nutrition"); // Make sure path is correct

const router = express.Router();

// POST /api/nutrition
router.post("/", async (req, res) => {
  const { cropName } = req.body;

  if (!cropName) return res.status(400).json({ error: "Crop name is required" });

  try {
    // Case-insensitive search
    const nutrition = await Nutrition.findOne({ cropName: new RegExp(`^${cropName}$`, "i") });

    if (!nutrition) {
      return res.status(404).json({ error: "Nutrition data not found for this crop" });
    }

    res.json({ nutrition });
  } catch (err) {
    console.error("Error fetching nutrition:", err);
    res.status(500).json({ error: "Failed to fetch nutrition data" });
  }
});

// GET ALL NUTRITION DATA
router.get("/all", async (req, res) => {
  try {
    const nutrition = await Nutrition.find();
    res.json(nutrition);
  } catch (err) {
    res.status(500).json({ message: "Error fetching nutrition data" });
  }
});


router.post("/add", async (req, res) => {
  const {
    cropName,
    nitrogen,
    nitrogenMeasure,
    phosphorus,
    phosphorusMeasure,
    potassium,
    potassiumMeasure,
    water,
    waterMeasure,
    otherNutrients,
  } = req.body;

  const newNutrition = new Nutrition({
    cropName,
    nitrogen,
    nitrogenMeasure,
    phosphorus,
    phosphorusMeasure,
    potassium,
    potassiumMeasure,
    water,
    waterMeasure,
    otherNutrients,
  });

  try {
    await newNutrition.save();
    res.json({ message: "Nutrition data added successfully" });
  } catch (err) {
    console.error("Error adding nutrition:", err);
    res.status(500).json({ error: "Failed to add nutrition data" });
  }
});

// UPDATE NUTRITION DATA
router.put("/update/:id", async (req, res) => {
  const { id } = req.params;
  const {
    cropName,
    nitrogen,
    nitrogenMeasure,
    phosphorus,
    phosphorusMeasure,
    potassium,
    potassiumMeasure,
    water,
    waterMeasure,
    otherNutrients,
  } = req.body;

  try {
    const updatedNutrition = await Nutrition.findByIdAndUpdate(
      id,
      {
        cropName,
        nitrogen,
        nitrogenMeasure,
        phosphorus,
        phosphorusMeasure,
        potassium,
        potassiumMeasure,
        water,
        waterMeasure,
        otherNutrients,
      },
      { new: true }
    );

    if (!updatedNutrition) {
      return res.status(404).json({ error: "Nutrition data not found" });
    }

    res.json({ message: "Nutrition data updated successfully", nutrition: updatedNutrition });
  } catch (err) {
    console.error("Error updating nutrition:", err);
    res.status(500).json({ error: "Failed to update nutrition data" });
  }
});

// DELETE NUTRITION DATA
router.delete("/delete/:id", async (req, res) => {
  const { id } = req.params;
  await Nutrition.findByIdAndDelete(id);
  res.json({ message: "Nutrition data deleted successfully" });
});

module.exports = router;

