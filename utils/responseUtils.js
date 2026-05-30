/**
 * Response Utility
 * Provides helper functions for sending consistent API responses
 */

const { HTTP_STATUS } = require('../config/constants');

/**
 * Send success response
 * @param {Object} res - Express response object
 * @param {Number} statusCode - HTTP status code
 * @param {String} message - Response message
 * @param {Object} data - Response data
 */
const sendSuccessResponse = (res, statusCode = HTTP_STATUS.OK, message = '', data = {}) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/**
 * Send error response
 * @param {Object} res - Express response object
 * @param {Number} statusCode - HTTP status code
 * @param {String} message - Error message
 * @param {Object} errors - Error details
 */
const sendErrorResponse = (res, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR, message = '', errors = {}) => {
  res.status(statusCode).json({
    success: false,
    message,
    ...(Object.keys(errors).length > 0 && { errors }),
  });
};

/**
 * Format pagination response
 * @param {Number} total - Total records
 * @param {Number} page - Current page
 * @param {Number} limit - Records per page
 * @returns {Object} - Pagination object
 */
const formatPagination = (total, page, limit) => {
  return {
    total,
    page: parseInt(page),
    limit: parseInt(limit),
    pages: Math.ceil(total / limit),
  };
};

module.exports = {
  sendSuccessResponse,
  sendErrorResponse,
  formatPagination,
};
