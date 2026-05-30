/**
 * Feedback Routes
 * Routes for feedback CRUD operations
 */

const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const authMiddleware = require('../middleware/authMiddleware');
const authorize = require('../middleware/authorizationMiddleware');
const { USER_ROLES } = require('../config/constants');

/**
 * Protected Routes - All routes require authentication
 */

// Create new feedback
// POST /api/feedback
router.post('/', authMiddleware, feedbackController.createFeedback);

// Get all feedback with filtering, searching, sorting, and pagination
// GET /api/feedback?category=bug&status=open&search=title&sort=latest&page=1&limit=10
router.get('/', authMiddleware, feedbackController.getAllFeedback);

// Get feedback stats
// GET /api/feedback/stats/summary
router.get('/stats/summary', authMiddleware, feedbackController.getFeedbackStats);

// Get single feedback by ID
// GET /api/feedback/:id
router.get('/:id', authMiddleware, feedbackController.getFeedbackById);

// Update feedback
// PUT /api/feedback/:id
router.put('/:id', authMiddleware, feedbackController.updateFeedback);

// Delete feedback (only admin can delete)
// DELETE /api/feedback/:id
router.delete(
  '/:id',
  authMiddleware,
  authorize([USER_ROLES.ADMIN]),
  feedbackController.deleteFeedback
);

module.exports = router;
