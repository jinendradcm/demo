// utils/responseFormatter.js

/**
 * Standard API response formatter
 * @param {boolean} success - true if request succeeded, false otherwise
 * @param {string} message - human-readable message
 * @param {Object} [data] - optional data payload
 * @param {Object} [meta] - optional metadata (pagination, counts, etc.)
 */
function formatResponse(success, message, data = null, meta = null) {
  const response = { success, message };

  if (data !== null) response.data = data;
  if (meta !== null) response.meta = meta;

  return response;
}

module.exports = { formatResponse };
