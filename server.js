/**
 * Feedback Tracker API Server
 * Main entry point for the application
 */

require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/database');

// Import middleware
const loggerMiddleware = require('./middleware/loggerMiddleware');
const errorHandler = require('./middleware/errorHandler');
const notFoundMiddleware = require('./middleware/notFoundMiddleware');

// Import routes
const authRoutes = require('./routes/authRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');

const app = express();

// Connect to MongoDB
connectDB();

/**
 * Security Middleware
 */

// Helmet helps secure Express apps by setting various HTTP headers
app.use(helmet());

// CORS - Allow requests from specified origins
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  })
);

// Rate Limiting - Prevent abuse
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
});

app.use(limiter);

/**
 * Body Parser Middleware
 */
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

/**
 * Logging Middleware
 */
app.use(loggerMiddleware);

/**
 * Health Check Endpoint
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

/**
 * API Routes
 */
app.use('/api/auth', authRoutes);
app.use('/api/feedback', feedbackRoutes);

/**
 * Root Endpoint
 */
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Feedback Tracker API',
    version: '1.0.0',
    info: 'Visit /api for full API documentation',
  });
});

/**
 * API Documentation Endpoint
 */
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Feedback Tracker API',
    version: '1.0.0',
    endpoints: {
      auth: [
        {
          method: 'POST',
          path: '/api/auth/register',
          description: 'Register a new user',
        },
        {
          method: 'POST',
          path: '/api/auth/login',
          description: 'Login user',
        },
        {
          method: 'GET',
          path: '/api/auth/profile',
          description: 'Get current user profile (requires authentication)',
        },
      ],
      feedback: [
        {
          method: 'POST',
          path: '/api/feedback',
          description: 'Create new feedback',
        },
        {
          method: 'GET',
          path: '/api/feedback',
          description: 'Get all feedback with filtering, searching, sorting, and pagination',
          query: {
            category: 'bug|feature-request|improvement|documentation|other',
            status: 'open|in-progress|resolved|closed',
            search: 'search term',
            sort: 'latest|oldest|highest-rating|lowest-rating',
            page: 'page number (default: 1)',
            limit: 'records per page (default: 10)',
          },
        },
        {
          method: 'GET',
          path: '/api/feedback/stats/summary',
          description: 'Get feedback statistics',
        },
        {
          method: 'GET',
          path: '/api/feedback/:id',
          description: 'Get single feedback by ID',
        },
        {
          method: 'PUT',
          path: '/api/feedback/:id',
          description: 'Update feedback',
        },
        {
          method: 'DELETE',
          path: '/api/feedback/:id',
          description: 'Delete feedback (admin only)',
        },
      ],
    },
  });
});

/**
 * 404 Not Found Middleware
 */
app.use(notFoundMiddleware);

/**
 * Error Handling Middleware (Must be last)
 */
app.use(errorHandler);

/**
 * Start Server
 */
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`✓ Server running on port ${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`✓ API Documentation: http://localhost:${PORT}/api`);
});

/**
 * Handle Unhandled Promise Rejections
 */
process.on('unhandledRejection', (err) => {
  console.error(`Unhandled Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});

/**
 * Handle Uncaught Exceptions
 */
process.on('uncaughtException', (err) => {
  console.error(`Uncaught Exception: ${err.message}`);
  process.exit(1);
});

module.exports = app;
