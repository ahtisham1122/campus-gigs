const jwt = require("jsonwebtoken");

function generateToken(userId) {
  return jwt.sign({}, process.env.JWT_SECRET, {
    subject: String(userId),
    expiresIn: "7d",
    algorithm: "HS256",
  });
}

module.exports = generateToken;
