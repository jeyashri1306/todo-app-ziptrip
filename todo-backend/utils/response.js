/**
 * Reusable utility helper for API responses.
 * Provides functions to format success and error JSON responses consistently.
 */

/**
 * Send a success response.
 * 
 * @param {object} res - Express response object.
 * @param {number} statusCode - HTTP status code.
 * @param {string} message - Description of the success operation.
 * @param {object|array|null} [data={}] - Payload data returned.
 * @returns {object} The Express JSON response.
 */
const sendSuccess = (res, statusCode, message, data = {}) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

/**
 * Send an error response.
 * 
 * @param {object} res - Express response object.
 * @param {number} statusCode - HTTP status code.
 * @param {string} message - Description of the error.
 * @returns {object} The Express JSON response.
 */
const sendError = (res, statusCode, message) => {
  return res.status(statusCode).json({
    success: false,
    message
  });
};

module.exports = {
  sendSuccess,
  sendError
};
