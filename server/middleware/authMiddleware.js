const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");
const httpError = require("../utils/httpError");

async function requireAuth(req, res, next) {
  const match = /^Bearer\s+(\S+)$/i.exec(req.get("authorization") || "");
  if (!match) throw httpError(401, "A Bearer token is required.");

  let payload;
  try {
    payload = jwt.verify(match[1], process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch {
    throw httpError(401, "Your session is invalid or expired. Log in again.");
  }

  if (!mongoose.isObjectIdOrHexString(payload.sub)) {
    throw httpError(401, "Your session is invalid. Log in again.");
  }

  req.user = await User.findById(payload.sub);
  if (!req.user) throw httpError(401, "Your account is no longer available.");
  next();
}

module.exports = requireAuth;
