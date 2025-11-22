const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Routes
const userRoutes = require("./routes/userRoutes");
const recommendationRoutes = require("./routes/recommendations");
const nutritionRoutes = require("./routes/nutritionRoutes");

app.use("/api/users", userRoutes);
app.use("/api/recommendations", recommendationRoutes); 
app.use("/api/nutrition", nutritionRoutes);


// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/smart-farm";
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

