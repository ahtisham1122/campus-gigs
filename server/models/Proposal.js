// models/Proposal.js
// A freelancer's bid on a gig: how much, how fast, and why they're a good fit.
const mongoose = require("mongoose");

const proposalSchema = new mongoose.Schema(
  {
    gig: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Gig",
      required: true,
    },
    freelancer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    bidAmount: {
      type: Number,
      required: [true, "Bid amount is required"],
      min: [1, "Bid amount must be at least 1"],
    },
    deliveryDays: {
      type: Number,
      required: [true, "Delivery time is required"],
      min: [1, "Delivery must be at least 1 day"],
      max: [90, "Delivery cannot exceed 90 days"],
    },
    coverLetter: {
      type: String,
      required: [true, "Cover letter is required"],
      trim: true,
      minlength: [20, "Cover letter must be at least 20 characters"],
      maxlength: [1500, "Cover letter cannot exceed 1500 characters"],
    },
    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected", "Withdrawn"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

// A freelancer can submit only ONE proposal per gig
proposalSchema.index({ gig: 1, freelancer: 1 }, { unique: true });

module.exports = mongoose.model("Proposal", proposalSchema);
