/**
 * Standardized API response structure
 */
class ApiResponse {
  constructor(success, message, data = null, errors = null) {
    this.success = success;
    this.message = message;
    if (data) this.data = data;
    if (errors) this.errors = errors;
  }
}

module.exports = ApiResponse;
