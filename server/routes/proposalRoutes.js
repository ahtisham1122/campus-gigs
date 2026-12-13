const express = require("express");
const { listMyProposals, acceptProposal, withdrawProposal } = require("../controllers/proposalController");
const requireAuth = require("../middleware/authMiddleware");
const { validId, validate } = require("../middleware/validate");

const router = express.Router();
router.use(requireAuth);
router.get("/mine", listMyProposals);
router.patch("/:id/accept", validId, validate, acceptProposal);
router.patch("/:id/withdraw", validId, validate, withdrawProposal);

module.exports = router;
