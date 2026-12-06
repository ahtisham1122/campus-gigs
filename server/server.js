// server.js
// Entry point of the backend: creates the Express app and starts listening.
require("dotenv").config({ quiet: true }); // Load variables from .env into process.env

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// ---------- Middleware ----------
app.use(cors()); // Allow the React app (different port) to call this API
app.use(express.json()); // Parse JSON request bodies into req.body

// ---------- Routes ----------
// Health check: a quick way to confirm the API is running
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Module 2 will add: app.use("/api/auth", require("./routes/authRoutes")); etc.

// 404 for unknown API routes
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});

// ---------- Start ----------
const PORT = process.env.PORT || 5000;

// Connect to the database first, then start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
