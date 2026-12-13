const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const httpError = require("../utils/httpError");
const { accountUser } = require("../utils/userView");

function session(user) {
  return { token: generateToken(user.id), user: accountUser(user) };
}

async function registerUser(req, res) {
  const { name, email, password, university, skills } = req.input;
  if (await User.exists({ email })) throw httpError(409, "Email already registered.");

  const hashedPassword = await bcrypt.hash(password, 12);
  try {
    const user = await User.create({ name, email, password: hashedPassword, university, skills });
    res.status(201).json({ message: "User registered successfully.", ...session(user) });
  } catch (error) {
    // The unique index also handles two requests registering the same email at once.
    if (error.code === 11000) throw httpError(409, "Email already registered.");
    throw error;
  }
}

async function loginUser(req, res) {
  const { email, password } = req.input;
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw httpError(401, "Invalid email or password.");
  }
  res.json(session(user));
}

function getMe(req, res) {
  res.json({ user: accountUser(req.user) });
}

module.exports = { registerUser, loginUser, getMe };
