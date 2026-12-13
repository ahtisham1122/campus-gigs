require("dotenv").config({ quiet: true });

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const Gig = require("./models/Gig");
const Proposal = require("./models/Proposal");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/gigs", require("./routes/gigRoutes"));
app.use("/api/proposals", require("./routes/proposalRoutes"));
app.use((req, res) => res.status(404).json({ message: "Route not found." }));
app.use(errorMiddleware);

async function start() {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is required.");
  await connectDB();
  // Wait for unique indexes before accepting registrations or bids.
  await Promise.all([User.init(), Gig.init(), Proposal.init()]);

  const port = Number(process.env.PORT || 5001);
  const server = app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
  server.on("error", (error) => {
    console.error("Could not start the HTTP server:", error.code);
    process.exit(1);
  });
}

if (require.main === module) {
  start().catch(async (error) => {
    const missingConfig = !process.env.JWT_SECRET || !process.env.MONGO_URI;
    console.error(missingConfig ? "Set JWT_SECRET and MONGO_URI in server/.env." : `Backend startup failed (${error.name}).`);
    await mongoose.disconnect();
    process.exitCode = 1;
  });
}

module.exports = app;
