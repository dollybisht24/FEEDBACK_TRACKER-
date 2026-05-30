/**
 * Authentication Routes
 * Routes for user registration, login, and profile
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * Public Routes
 */

// Register a new user
// POST /api/auth/register
router.post('/register', authController.register);

// Login user
// POST /api/auth/login
router.post('/login', authController.login);

/**
 * Protected Routes
 */

// Get current user profile
// GET /api/auth/profile
router.get('/profile', authMiddleware, authController.getProfile);

module.exports = router;
