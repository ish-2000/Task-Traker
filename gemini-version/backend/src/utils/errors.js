class AppError extends Error {
  constructor(message, statusCode, errors) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode || 500;
    this.errors = errors;
  }
}

module.exports = { AppError };
