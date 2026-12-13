const mongoose = require("mongoose");
const Gig = require("../models/Gig");
const Proposal = require("../models/Proposal");
const requireOwnedGig = require("../utils/gigOwnership");
const httpError = require("../utils/httpError");
const { personFields } = require("../utils/userView");

async function submitProposal(req, res) {
  let proposal;
  try {
    proposal = await mongoose.connection.transaction(async (session) => {
      const gig = await Gig.findById(req.params.id).session(session);
      if (!gig) throw httpError(404, "Gig not found.");
      if (gig.postedBy.equals(req.user.id)) throw httpError(403, "You cannot bid on your own gig.");

      // All competing submissions, deletions and acceptances write to this same gig.
      const locked = await Gig.updateOne(
        { _id: gig.id, status: "Open" },
        { $inc: { __v: 1 } },
        { session, timestamps: false }
      );
      if (!locked.matchedCount) throw httpError(409, "Only open gigs accept proposals.");

      const [created] = await Proposal.create(
        [{ ...req.input, gig: gig.id, freelancer: req.user.id }],
        { session }
      );
      return created;
    });
  } catch (error) {
    if (error.code === 11000) throw httpError(409, "You already submitted a proposal for this gig.");
    throw error;
  }
  res.status(201).json({ message: "Proposal submitted.", proposal });
}

async function listReceived(req, res) {
  await requireOwnedGig(req.params.id, req.user.id);
  const proposals = await Proposal.find({ gig: req.params.id })
    .select("-__v").populate("freelancer", personFields).sort("-createdAt");
  res.json({ proposals });
}

async function listMyProposals(req, res) {
  const proposals = await Proposal.find({ freelancer: req.user.id })
    .select("-__v").populate("gig", "title status budget").sort("-createdAt");
  res.json({ proposals });
}

async function acceptProposal(req, res) {
  const result = await mongoose.connection.transaction(async (session) => {
    const proposal = await Proposal.findById(req.params.id).session(session);
    if (!proposal) throw httpError(404, "Proposal not found.");
    const gig = await requireOwnedGig(proposal.gig, req.user.id, session);
    if (proposal.status !== "Pending") throw httpError(409, "Only pending proposals can be accepted.");

    const updatedGig = await Gig.findOneAndUpdate(
      { _id: gig.id, postedBy: req.user.id, status: "Open", acceptedProposal: null },
      { $set: { status: "In Progress", hiredFreelancer: proposal.freelancer, acceptedProposal: proposal.id } },
      { returnDocument: "after", session }
    ).select("-__v");
    if (!updatedGig) throw httpError(409, "This gig is no longer open for hiring.");

    const accepted = await Proposal.findOneAndUpdate(
      { _id: proposal.id, gig: gig.id, status: "Pending" },
      { $set: { status: "Accepted" } },
      { returnDocument: "after", session }
    ).select("-__v");
    if (!accepted) throw httpError(409, "Only pending proposals can be accepted.");

    await Proposal.updateMany(
      { gig: gig.id, _id: { $ne: proposal.id }, status: "Pending" },
      { $set: { status: "Rejected" } },
      { session }
    );
    return { gig: updatedGig, proposal: accepted };
  });
  res.json({ message: "Proposal accepted.", ...result });
}

async function withdrawProposal(req, res) {
  const proposal = await Proposal.findById(req.params.id);
  if (!proposal) throw httpError(404, "Proposal not found.");
  if (!proposal.freelancer.equals(req.user.id)) {
    throw httpError(403, "Only the freelancer who submitted this proposal can withdraw it.");
  }

  const withdrawn = await Proposal.findOneAndUpdate(
    { _id: proposal.id, freelancer: req.user.id, status: "Pending" },
    { $set: { status: "Withdrawn" } },
    { returnDocument: "after" }
  ).select("-__v");
  if (!withdrawn) throw httpError(409, "Only pending proposals can be withdrawn.");
  res.json({ message: "Proposal withdrawn.", proposal: withdrawn });
}

module.exports = { submitProposal, listReceived, listMyProposals, acceptProposal, withdrawProposal };
