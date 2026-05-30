/**
 * Feedback Model
 * Defines the schema for feedback documents in MongoDB
 */

const mongoose = require('mongoose');
const { FEEDBACK_STATUS, FEEDBACK_CATEGORIES } = require('../config/constants');

const feedbackSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    message: {
      type: String,
      required: [true, 'Please provide a message'],
      minlength: [10, 'Message must be at least 10 characters'],
      maxlength: [5000, 'Message cannot exceed 5000 characters'],
    },
    category: {
      type: String,
      enum: [
        FEEDBACK_CATEGORIES.BUG,
        FEEDBACK_CATEGORIES.FEATURE_REQUEST,
        FEEDBACK_CATEGORIES.IMPROVEMENT,
        FEEDBACK_CATEGORIES.DOCUMENTATION,
        FEEDBACK_CATEGORIES.OTHER,
      ],
      default: FEEDBACK_CATEGORIES.OTHER,
    },
    rating: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
      required: [true, 'Please provide a rating'],
    },
    status: {
      type: String,
      enum: [
        FEEDBACK_STATUS.OPEN,
        FEEDBACK_STATUS.IN_PROGRESS,
        FEEDBACK_STATUS.RESOLVED,
        FEEDBACK_STATUS.CLOSED,
      ],
      default: FEEDBACK_STATUS.OPEN,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Feedback must be created by a user'],
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
  }
);

// Compound index for better query performance
feedbackSchema.index({ createdBy: 1, createdAt: -1 });
feedbackSchema.index({ category: 1, status: 1 });
feedbackSchema.index({ title: 'text' }); // Text index for searching

module.exports = mongoose.model('Feedback', feedbackSchema);
