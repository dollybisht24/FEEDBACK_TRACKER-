/**
 * Authorization Middleware
 * Checks if user has required role
 */

const { HTTP_STATUS, ERROR_MESSAGES, USER_ROLES } = require('../config/constants');

const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(HTTP_STATUS.UNAUTHORIZED).json({
        success: false,
        message: ERROR_MESSAGES.UNAUTHORIZED_ACCESS,
      });
    }

    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(HTTP_STATUS.FORBIDDEN).json({
        success: false,
        message: ERROR_MESSAGES.UNAUTHORIZED_ACCESS,
      });
    }

    next();
  };
};

module.exports = authorize;
