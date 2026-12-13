function errorMiddleware(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body." });
  }
  if (error.type === "entity.too.large") {
    return res.status(400).json({ message: "Request body is too large." });
  }
  if (error.status >= 400 && error.status <= 499) {
    return res.status(error.status).json({ message: error.message });
  }
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: "Invalid input." });
  }
  if (error.code === 11000) {
    return res.status(409).json({ message: "This record already exists." });
  }

  // Keep database errors and request data out of API responses and logs.
  console.error("Request failed:", error.name);
  return res.status(500).json({ message: "An internal server error occurred." });
}

module.exports = errorMiddleware;
