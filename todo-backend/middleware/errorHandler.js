/**
 * Global error handler middleware.
 * Catches all unhandled errors in the application and returns a standardized response.
 */

const { sendError } = require('../utils/response');

/**
 * Global Error Handler.
 * 
 * @param {object} err - The error object.
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function.
 * @returns {object} The API error response.
 */
const errorHandler = (err, req, res, next) => {
  // Log error stack for debugging
  console.error(err.stack);

  const statusCode = err.status || 500;
  const message = err.message || 'Internal Server Error';

  return sendError(res, statusCode, message);
};

module.exports = errorHandler;
