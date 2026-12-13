const User = require("../models/User");
const httpError = require("../utils/httpError");
const { publicUser, accountUser, publicUserFields } = require("../utils/userView");

async function getUser(req, res) {
  const user = await User.findById(req.params.id).select(publicUserFields);
  if (!user) throw httpError(404, "User not found.");
  res.json({ user: publicUser(user) });
}

async function updateMe(req, res) {
  if (!Object.keys(req.input).length) throw httpError(400, "Provide a profile field to update.");

  const user = await User.findByIdAndUpdate(req.user.id, { $set: req.input }, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!user) throw httpError(404, "User not found.");
  res.json({ message: "Profile updated.", user: accountUser(user) });
}

module.exports = { getUser, updateMe };
