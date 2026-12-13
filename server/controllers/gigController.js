const mongoose = require("mongoose");
const Gig = require("../models/Gig");
const Proposal = require("../models/Proposal");
const requireOwnedGig = require("../utils/gigOwnership");
const httpError = require("../utils/httpError");
const { personFields } = require("../utils/userView");

const publicFields = "-hiredFreelancer -acceptedProposal -__v";

async function listGigs(req, res) {
  const gigs = await Gig.find({ status: "Open" })
    .select(publicFields).populate("postedBy", personFields).sort("-createdAt");
  res.json({ gigs });
}

async function listMyGigs(req, res) {
  const gigs = await Gig.find({ postedBy: req.user.id })
    .select("-__v").populate("postedBy", personFields).sort("-createdAt").lean();
  const totals = await Proposal.aggregate([
    { $match: { gig: { $in: gigs.map((gig) => gig._id) } } },
    { $group: { _id: "$gig", count: { $sum: 1 } } },
  ]);
  const counts = new Map(totals.map(({ _id, count }) => [String(_id), count]));
  for (const gig of gigs) gig.proposalCount = counts.get(String(gig._id)) || 0;
  res.json({ gigs });
}

async function getGig(req, res) {
  const gig = await Gig.findById(req.params.id)
    .select(publicFields).populate("postedBy", personFields).lean();
  if (!gig) throw httpError(404, "Gig not found.");
  gig.proposalCount = await Proposal.countDocuments({ gig: gig._id });
  res.json({ gig });
}

async function createGig(req, res) {
  const { id } = await Gig.create({ ...req.input, postedBy: req.user.id });
  const gig = await Gig.findById(id).select(publicFields).populate("postedBy", personFields);
  res.status(201).json({ message: "Gig created.", gig });
}

async function updateGig(req, res) {
  const gig = await requireOwnedGig(req.params.id, req.user.id);
  if (!Object.keys(req.input).length) throw httpError(400, "Provide a gig field to update.");

  const updated = await Gig.findOneAndUpdate(
    { _id: gig.id, postedBy: req.user.id, status: "Open" },
    { $set: req.input },
    { returnDocument: "after", runValidators: true }
  ).select(publicFields).populate("postedBy", personFields);
  if (!updated) throw httpError(409, "Only open gigs can be edited.");
  res.json({ message: "Gig updated.", gig: updated });
}

async function deleteGig(req, res) {
  await mongoose.connection.transaction(async (session) => {
    const gig = await requireOwnedGig(req.params.id, req.user.id, session);
    const deleted = await Gig.deleteOne({ _id: gig.id, postedBy: req.user.id, status: "Open" }, { session });
    if (!deleted.deletedCount) throw httpError(409, "Only open gigs can be deleted.");
    // Remove dependent proposals in the same transaction as the gig.
    await Proposal.deleteMany({ gig: gig.id }, { session });
  });
  res.json({ message: "Gig deleted." });
}

module.exports = { listGigs, listMyGigs, getGig, createGig, updateGig, deleteGig };
