const express = require("express");
const { body } = require("express-validator");
const { registerUser, loginUser, getMe } = require("../controllers/authController");
const requireAuth = require("../middleware/authMiddleware");
const { textField, skillTags, validate } = require("../middleware/validate");

const router = express.Router();

const email = body("email").isString().withMessage("Email must be text.").bail()
  .trim().isEmail().withMessage("Please enter a valid email.").bail().toLowerCase();
const password = body("password").isString().withMessage("Password must be text.").bail()
  .isLength({ min: 6 }).withMessage("Password must be at least 6 characters.").bail()
  .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
  .withMessage("Password cannot exceed 72 bytes.");

router.post("/register",
  textField("name", "Name", 1, 60), email, password,
  textField("university", "University", 1, 120), skillTags(), validate, registerUser
);
router.post("/login", email, password, validate, loginUser);
router.get("/me", requireAuth, getMe);

module.exports = router;
