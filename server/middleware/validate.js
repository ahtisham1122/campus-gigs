const { body, param, matchedData, validationResult } = require("express-validator");

function validate(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json({
      message: result.array()[0].msg,
      errors: result.array().map((error) => error.msg),
    });
  }

  // Only fields declared by the route can reach its controller.
  req.input = matchedData(req, { locations: ["body"] });
  next();
}

function textField(field, label, min, max) {
  return body(field)
    .isString().withMessage(`${label} must be text.`).bail()
    .trim()
    .isLength({ min, max }).withMessage(
      min ? `${label} must be ${min}–${max} characters.` : `${label} cannot exceed ${max} characters.`
    );
}

function skillTags() {
  return body("skills")
    .optional()
    .custom((tags) => Array.isArray(tags) && tags.every((tag) => typeof tag === "string"))
    .withMessage("Skills must be an array of strings.").bail()
    .customSanitizer((tags) => {
      const seen = new Set();
      return tags.map((tag) => tag.trim().replace(/[\s,]+$/, "")).filter((tag) => {
        const key = tag.toLowerCase();
        if (!tag || seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    })
    .custom((tags) => tags.length <= 20 && tags.every((tag) => tag.length <= 40))
    .withMessage("Use up to 20 skills with at most 40 characters each.");
}

const validId = param("id").isMongoId().withMessage("Invalid ID.");

module.exports = { validate, textField, skillTags, validId };
