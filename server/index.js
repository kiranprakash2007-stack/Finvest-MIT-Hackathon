/**
 * FinVest AI – Express Server Entry Point
 *
 * Handles:
 * - MongoDB connection
 * - CORS for frontend
 * - Chat persistence API
 *
 * Note: AI inference runs client-side via Chrome built-in AI (Gemini Nano).
 * This server only persists conversations and user profiles to MongoDB.
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const chatRoutes = require("./routes/chatRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "10mb" }));

// Routes
app.use("/api", chatRoutes);

// Root
app.get("/", (req, res) => {
  res.json({ message: "FinVest AI Server running", version: "1.0.0" });
});

// Start server
const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 FinVest AI server running on port ${PORT}`);
  });
};

start();
