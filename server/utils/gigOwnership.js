const Gig = require("../models/Gig");
const httpError = require("./httpError");

async function requireOwnedGig(id, ownerId, session) {
  const query = Gig.findById(id);
  if (session) query.session(session);
  const gig = await query;
  if (!gig) throw httpError(404, "Gig not found.");
  if (!gig.postedBy.equals(ownerId)) throw httpError(403, "Only the gig owner can do this.");
  return gig;
}

module.exports = requireOwnedGig;
