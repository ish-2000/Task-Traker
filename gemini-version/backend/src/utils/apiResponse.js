/**
 * Standard API response format:
 * { success: boolean, message: string, data?: any, errors?: any }
 */
function apiResponse({ success, message, data, errors }) {
  const payload = { success, message };
  if (data !== undefined) payload.data = data;
  if (errors !== undefined) payload.errors = errors;
  return payload;
}

module.exports = { apiResponse };
