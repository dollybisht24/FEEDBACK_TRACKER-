/**
 * Not Found Middleware
 * Handles requests to non-existent routes
 */

const { HTTP_STATUS } = require('../config/constants');

const notFoundMiddleware = (req, res, next) => {
  res.status(HTTP_STATUS.NOT_FOUND).json({
    success: false,
    message: `Route ${req.originalUrl} does not exist`,
  });
};

module.exports = notFoundMiddleware;
