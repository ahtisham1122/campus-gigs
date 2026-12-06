// models/Gig.js
// A short job posted by a student (e.g. "Design a poster for our club").
const mongoose = require("mongoose");

const gigSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [5, "Title must be at least 5 characters"],
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [20, "Description must be at least 20 characters"],
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: ["Design", "Tutoring", "Coding", "Other"],
        message: "{VALUE} is not a valid category",
      },
    },
    budget: {
      type: Number,
      required: [true, "Budget is required"],
      min: [1, "Budget must be at least 1"],
    },
    deadline: {
      type: Date,
      required: [true, "Deadline is required"],
    },
    skills: {
      type: [String], // Skills the poster is looking for
      default: [],
    },
    // The student who created the gig
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["Open", "In Progress", "Completed", "Cancelled"],
      default: "Open",
    },
    // Filled in once the poster accepts a proposal
    hiredFreelancer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    acceptedProposal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Proposal",
      default: null,
    },
  },
  { timestamps: true }
);

// Index to speed up the common "browse open gigs by category" query
gigSchema.index({ status: 1, category: 1 });

module.exports = mongoose.model("Gig", gigSchema);
