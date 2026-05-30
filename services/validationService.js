/**
 * Validation Service
 * Provides utility functions for request validation
 */

const { HTTP_STATUS } = require('../config/constants');

/**
 * Validate required fields
 * @param {Object} data - Request body data
 * @param {Array} fields - Required fields
 * @returns {Object} - Validation result
 */
const validateRequiredFields = (data, fields) => {
  const errors = {};

  fields.forEach((field) => {
    if (!data[field] || (typeof data[field] === 'string' && data[field].trim() === '')) {
      errors[field] = `${field} is required`;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate email format
 * @param {String} email - Email to validate
 * @returns {Boolean} - Validation result
 */
const validateEmail = (email) => {
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return emailRegex.test(email);
};

/**
 * Validate rating (1-5)
 * @param {Number} rating - Rating to validate
 * @returns {Boolean} - Validation result
 */
const validateRating = (rating) => {
  const num = parseInt(rating);
  return num >= 1 && num <= 5;
};

/**
 * Sanitize user input (prevent XSS)
 * @param {String} input - Input to sanitize
 * @returns {String} - Sanitized input
 */
const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove < and > characters
    .slice(0, 5000); // Limit to 5000 characters
};

module.exports = {
  validateRequiredFields,
  validateEmail,
  validateRating,
  sanitizeInput,
};
