const express = require("express");
const { body } = require("express-validator");
const { listGigs, listMyGigs, getGig, createGig, updateGig, deleteGig } = require("../controllers/gigController");
const { submitProposal, listReceived } = require("../controllers/proposalController");
const requireAuth = require("../middleware/authMiddleware");
const { textField, skillTags, validId, validate } = require("../middleware/validate");

const router = express.Router();

function gigFields(partial = false) {
  const fields = [
    textField("title", "Title", 5, 100),
    textField("description", "Description", 20, 2000),
    body("category").isString().bail().isIn(["Design", "Tutoring", "Coding", "Other"])
      .withMessage("Select a valid category."),
    body("budget").custom((value) => Number.isFinite(value) && value >= 1)
      .withMessage("Budget must be a number of at least 1."),
    body("deadline").isString().withMessage("Deadline must be an ISO date.").bail()
      .isISO8601({ strict: true, strictSeparator: true }).withMessage("Enter a valid deadline.")
      .bail().custom((value) => Number.isFinite(Date.parse(value))).withMessage("Enter a valid deadline.")
      .toDate(),
  ];
  return [...(partial ? fields.map((field) => field.optional()) : fields), skillTags()];
}

router.get("/", listGigs);
router.get("/mine", requireAuth, listMyGigs);
router.post("/", requireAuth, gigFields(), validate, createGig);
router.get("/:id", validId, validate, getGig);
router.put("/:id", requireAuth, validId, gigFields(true), validate, updateGig);
router.delete("/:id", requireAuth, validId, validate, deleteGig);

router.get("/:id/proposals", requireAuth, validId, validate, listReceived);
router.post("/:id/proposals", requireAuth, validId,
  body("bidAmount").custom((value) => Number.isFinite(value) && value >= 1)
    .withMessage("Bid amount must be a number of at least 1."),
  body("deliveryDays").custom((value) => Number.isInteger(value) && value >= 1 && value <= 90)
    .withMessage("Delivery must be a whole number from 1 to 90 days."),
  textField("coverLetter", "Cover letter", 20, 1500), validate, submitProposal
);

module.exports = router;
