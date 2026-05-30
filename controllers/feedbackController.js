/**
 * Feedback Controller
 * Handles all feedback-related operations (CRUD)
 */

const Feedback = require('../models/Feedback');
const { HTTP_STATUS, ERROR_MESSAGES, SUCCESS_MESSAGES } = require('../config/constants');

/**
 * Create new feedback
 * POST /api/feedback
 */
exports.createFeedback = async (req, res, next) => {
  try {
    const { title, message, category, rating } = req.body;

    // Validate required fields
    if (!title || !message || !rating) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        success: false,
        message: ERROR_MESSAGES.VALIDATION_ERROR,
        errors: {
          title: !title ? 'Title is required' : null,
          message: !message ? 'Message is required' : null,
          rating: !rating ? 'Rating is required' : null,
        },
      });
    }

    const feedback = new Feedback({
      title,
      message,
      category: category || 'other',
      rating,
      createdBy: req.user.id,
    });

    await feedback.save();
    await feedback.populate('createdBy', 'name email');

    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      message: SUCCESS_MESSAGES.FEEDBACK_CREATED,
      data: {
        feedback,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all feedback with filtering, searching, sorting, and pagination
 * GET /api/feedback?category=bug&status=open&search=title&sort=latest&page=1&limit=10
 */
exports.getAllFeedback = async (req, res, next) => {
  try {
    const {
      category,
      status,
      search,
      sort = 'latest',
      page = 1,
      limit = 10,
    } = req.query;

    // Build query
    let query = {};

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Search by title
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } },
      ];
    }

    // Handle sorting
    let sortQuery = {};
    if (sort === 'latest') {
      sortQuery = { createdAt: -1 };
    } else if (sort === 'oldest') {
      sortQuery = { createdAt: 1 };
    } else if (sort === 'highest-rating') {
      sortQuery = { rating: -1 };
    } else if (sort === 'lowest-rating') {
      sortQuery = { rating: 1 };
    }

    // Calculate pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Get total count for pagination
    const total = await Feedback.countDocuments(query);

    // Get feedback with pagination
    const feedbacks = await Feedback.find(query)
      .populate('createdBy', 'name email')
      .sort(sortQuery)
      .limit(limitNum)
      .skip(skip)
      .exec();

    res.status(HTTP_STATUS.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.FEEDBACK_FETCHED,
      data: {
        feedbacks,
        pagination: {
          total,
          page: pageNum,
          limit: limitNum,
          pages: Math.ceil(total / limitNum),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single feedback by ID
 * GET /api/feedback/:id
 */
exports.getFeedbackById = async (req, res, next) => {
  try {
    const feedback = await Feedback.findById(req.params.id).populate(
      'createdBy',
      'name email'
    );

    if (!feedback) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        success: false,
        message: ERROR_MESSAGES.FEEDBACK_NOT_FOUND,
      });
    }

    res.status(HTTP_STATUS.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.FEEDBACK_FETCHED,
      data: {
        feedback,
      },
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        success: false,
        message: ERROR_MESSAGES.FEEDBACK_NOT_FOUND,
      });
    }
    next(error);
  }
};

/**
 * Update feedback
 * PUT /api/feedback/:id
 */
exports.updateFeedback = async (req, res, next) => {
  try {
    let feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        success: false,
        message: ERROR_MESSAGES.FEEDBACK_NOT_FOUND,
      });
    }

    // Check if user is the creator or admin
    if (
      feedback.createdBy.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(HTTP_STATUS.FORBIDDEN).json({
        success: false,
        message: ERROR_MESSAGES.UNAUTHORIZED_ACCESS,
      });
    }

    // Update fields
    const { title, message, category, rating, status } = req.body;

    if (title) feedback.title = title;
    if (message) feedback.message = message;
    if (category) feedback.category = category;
    if (rating) feedback.rating = rating;
    if (status) feedback.status = status;

    await feedback.save();
    await feedback.populate('createdBy', 'name email');

    res.status(HTTP_STATUS.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.FEEDBACK_UPDATED,
      data: {
        feedback,
      },
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        success: false,
        message: ERROR_MESSAGES.FEEDBACK_NOT_FOUND,
      });
    }
    next(error);
  }
};

/**
 * Delete feedback
 * DELETE /api/feedback/:id
 * Only admin can delete feedback
 */
exports.deleteFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        success: false,
        message: ERROR_MESSAGES.FEEDBACK_NOT_FOUND,
      });
    }

    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(HTTP_STATUS.FORBIDDEN).json({
        success: false,
        message: ERROR_MESSAGES.UNAUTHORIZED_ACCESS,
      });
    }

    await Feedback.findByIdAndDelete(req.params.id);

    res.status(HTTP_STATUS.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.FEEDBACK_DELETED,
      data: {},
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        success: false,
        message: ERROR_MESSAGES.FEEDBACK_NOT_FOUND,
      });
    }
    next(error);
  }
};

/**
 * Get feedback stats
 * GET /api/feedback/stats/summary
 */
exports.getFeedbackStats = async (req, res, next) => {
  try {
    const totalFeedback = await Feedback.countDocuments();
    const byCategory = await Feedback.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
    ]);
    const byStatus = await Feedback.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);
    const averageRating = await Feedback.aggregate([
      {
        $group: {
          _id: null,
          average: { $avg: '$rating' },
        },
      },
    ]);

    res.status(HTTP_STATUS.OK).json({
      success: true,
      message: 'Stats fetched successfully',
      data: {
        totalFeedback,
        byCategory,
        byStatus,
        averageRating: averageRating[0]?.average || 0,
      },
    });
  } catch (error) {
    next(error);
  }
};
