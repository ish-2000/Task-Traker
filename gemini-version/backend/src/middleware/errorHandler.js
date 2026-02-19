const { apiResponse } = require("../utils/apiResponse");

/**
 * Centralized error handler:
 * - normalizes known errors (AppError, Mongoose validation/cast)
 * - never leaks stack traces in production scenarios (kept minimal here)
 */
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  // Mongoose validation errors
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));

    return res.status(400).json(
      apiResponse({
        success: false,
        message: "Validation failed",
        errors,
      }),
    );
  }

  // Mongoose cast errors (e.g., invalid ObjectId in some operations)
  if (err.name === "CastError") {
    return res.status(400).json(
      apiResponse({
        success: false,
        message: "Invalid identifier format",
      }),
    );
  }

  return res.status(statusCode).json(
    apiResponse({
      success: false,
      message: err.message || "Internal server error",
      errors: err.errors,
    }),
  );
}

module.exports = errorHandler;
