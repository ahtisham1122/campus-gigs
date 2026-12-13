const express = require("express");
const { getUser, updateMe } = require("../controllers/userController");
const requireAuth = require("../middleware/authMiddleware");
const { textField, skillTags, validId, validate } = require("../middleware/validate");

const router = express.Router();
router.use(requireAuth);

router.put("/me",
  textField("name", "Name", 1, 60).optional(),
  textField("university", "University", 0, 120).optional(),
  textField("bio", "Bio", 0, 500).optional(),
  skillTags(), validate, updateMe
);
router.get("/:id", validId, validate, getUser);

module.exports = router;
