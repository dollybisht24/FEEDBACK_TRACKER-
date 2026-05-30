/**
 * Sample API Responses
 * Examples of all API responses for testing and documentation
 */

// ============================================================================
// AUTHENTICATION RESPONSES
// ============================================================================

// Successful Registration
const registerSuccess = {
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2024-01-01T10:30:00.000Z",
      "updatedAt": "2024-01-01T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsImVtYWlsIjoiam9obkBleGFtcGxlLmNvbSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzA0MTA2NjAwLCJleHAiOjE3MDQ3MTExMDB9.abcd1234"
  }
};

// Successful Login
const loginSuccess = {
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2024-01-01T10:30:00.000Z",
      "updatedAt": "2024-01-01T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsImVtYWlsIjoiam9obkBleGFtcGxlLmNvbSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzA0MTA2NjAwLCJleHAiOjE3MDQ3MTExMDB9.abcd1234"
  }
};

// User Already Exists Error
const userExistsError = {
  "success": false,
  "message": "A email with that value already exists"
};

// Invalid Credentials Error
const invalidCredentialsError = {
  "success": false,
  "message": "Invalid email or password"
};

// ============================================================================
// FEEDBACK RESPONSES
// ============================================================================

// Successful Feedback Creation
const createFeedbackSuccess = {
  "success": true,
  "message": "Feedback created successfully",
  "data": {
    "feedback": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Bug in login form",
      "message": "The login form doesn't validate email properly. It accepts invalid emails like 'test@' or '@example.com'",
      "category": "bug",
      "rating": 4,
      "status": "open",
      "createdBy": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2024-01-01T11:00:00.000Z",
      "updatedAt": "2024-01-01T11:00:00.000Z"
    }
  }
};

// Successful Get All Feedback (With Pagination)
const getAllFeedbackSuccess = {
  "success": true,
  "message": "Feedback fetched successfully",
  "data": {
    "feedbacks": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "title": "Bug in login form",
        "message": "The login form doesn't validate email properly",
        "category": "bug",
        "rating": 4,
        "status": "open",
        "createdBy": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "John Doe",
          "email": "john@example.com"
        },
        "createdAt": "2024-01-01T11:00:00.000Z",
        "updatedAt": "2024-01-01T11:00:00.000Z"
      },
      {
        "_id": "507f1f77bcf86cd799439013",
        "title": "Feature request: Dark mode",
        "message": "It would be great if the application had a dark mode option",
        "category": "feature-request",
        "rating": 5,
        "status": "open",
        "createdBy": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "John Doe",
          "email": "john@example.com"
        },
        "createdAt": "2024-01-01T12:00:00.000Z",
        "updatedAt": "2024-01-01T12:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "pages": 3
    }
  }
};

// Successful Get Single Feedback
const getSingleFeedbackSuccess = {
  "success": true,
  "message": "Feedback fetched successfully",
  "data": {
    "feedback": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Bug in login form",
      "message": "The login form doesn't validate email properly. Detailed description...",
      "category": "bug",
      "rating": 4,
      "status": "open",
      "createdBy": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2024-01-01T11:00:00.000Z",
      "updatedAt": "2024-01-01T11:00:00.000Z"
    }
  }
};

// Successful Update Feedback
const updateFeedbackSuccess = {
  "success": true,
  "message": "Feedback updated successfully",
  "data": {
    "feedback": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Bug in login form - RESOLVED",
      "message": "The login form doesn't validate email properly. Updated with more details...",
      "category": "bug",
      "rating": 5,
      "status": "resolved",
      "createdBy": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2024-01-01T11:00:00.000Z",
      "updatedAt": "2024-01-01T13:30:00.000Z"
    }
  }
};

// Successful Delete Feedback
const deleteFeedbackSuccess = {
  "success": true,
  "message": "Feedback deleted successfully",
  "data": {}
};

// Feedback Not Found Error
const feedbackNotFoundError = {
  "success": false,
  "message": "Feedback not found"
};

// Unauthorized Access Error
const unauthorizedAccessError = {
  "success": false,
  "message": "You are not authorized to perform this action"
};

// ============================================================================
// STATISTICS RESPONSES
// ============================================================================

// Successful Get Feedback Statistics
const feedbackStatsSuccess = {
  "success": true,
  "message": "Stats fetched successfully",
  "data": {
    "totalFeedback": 25,
    "byCategory": [
      {
        "_id": "bug",
        "count": 10
      },
      {
        "_id": "feature-request",
        "count": 8
      },
      {
        "_id": "improvement",
        "count": 5
      },
      {
        "_id": "documentation",
        "count": 2
      }
    ],
    "byStatus": [
      {
        "_id": "open",
        "count": 12
      },
      {
        "_id": "in-progress",
        "count": 8
      },
      {
        "_id": "resolved",
        "count": 4
      },
      {
        "_id": "closed",
        "count": 1
      }
    ],
    "averageRating": 4.2
  }
};

// ============================================================================
// ERROR RESPONSES
// ============================================================================

// Validation Error
const validationError = {
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": "Invalid email address",
    "password": "Password must be at least 6 characters"
  }
};

// Missing Required Fields
const missingFieldsError = {
  "success": false,
  "message": "Validation error",
  "errors": {
    "title": "Title is required",
    "message": "Message is required",
    "rating": "Rating is required"
  }
};

// Unauthorized - Missing Token
const missingTokenError = {
  "success": false,
  "message": "Authorization token is missing"
};

// Unauthorized - Invalid Token
const invalidTokenError = {
  "success": false,
  "message": "Invalid or expired token",
  "error": "jwt malformed"
};

// Server Error
const serverError = {
  "success": false,
  "message": "Internal server error"
};

// Route Not Found
const notFoundError = {
  "success": false,
  "message": "Route /api/unknown does not exist"
};

module.exports = {
  // Auth responses
  registerSuccess,
  loginSuccess,
  userExistsError,
  invalidCredentialsError,
  
  // Feedback responses
  createFeedbackSuccess,
  getAllFeedbackSuccess,
  getSingleFeedbackSuccess,
  updateFeedbackSuccess,
  deleteFeedbackSuccess,
  feedbackNotFoundError,
  unauthorizedAccessError,
  
  // Stats responses
  feedbackStatsSuccess,
  
  // Error responses
  validationError,
  missingFieldsError,
  missingTokenError,
  invalidTokenError,
  serverError,
  notFoundError,
};
