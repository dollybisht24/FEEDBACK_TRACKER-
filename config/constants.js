/**
 * Constants Configuration
 * Contains application-wide constants and configurations
 */

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_EXISTS: 'User with this email already exists',
  USER_NOT_FOUND: 'User not found',
  UNAUTHORIZED_ACCESS: 'You are not authorized to perform this action',
  FEEDBACK_NOT_FOUND: 'Feedback not found',
  INVALID_TOKEN: 'Invalid or expired token',
  TOKEN_MISSING: 'Authorization token is missing',
  SERVER_ERROR: 'Internal server error',
  VALIDATION_ERROR: 'Validation error',
};

const SUCCESS_MESSAGES = {
  USER_CREATED: 'User registered successfully',
  LOGIN_SUCCESS: 'Login successful',
  FEEDBACK_CREATED: 'Feedback created successfully',
  FEEDBACK_UPDATED: 'Feedback updated successfully',
  FEEDBACK_DELETED: 'Feedback deleted successfully',
  FEEDBACK_FETCHED: 'Feedback fetched successfully',
};

const FEEDBACK_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in-progress',
  RESOLVED: 'resolved',
  CLOSED: 'closed',
};

const FEEDBACK_CATEGORIES = {
  BUG: 'bug',
  FEATURE_REQUEST: 'feature-request',
  IMPROVEMENT: 'improvement',
  DOCUMENTATION: 'documentation',
  OTHER: 'other',
};

const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
};

module.exports = {
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  FEEDBACK_STATUS,
  FEEDBACK_CATEGORIES,
  USER_ROLES,
};
