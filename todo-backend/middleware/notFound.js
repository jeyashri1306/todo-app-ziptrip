/**
 * Middleware to handle routes that are not found (404).
 */

const { sendError } = require('../utils/response');

/**
 * 404 Route Not Found Middleware.
 * 
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function.
 * @returns {object} The 404 error API response.
 */
const notFound = (req, res, next) => {
  return sendError(res, 404, `Route not found - ${req.originalUrl}`);
};

module.exports = notFound;
