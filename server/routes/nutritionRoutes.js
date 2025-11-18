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

module.exports = router;

