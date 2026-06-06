import Analytics from '../models/Analytics.js';

// @desc    Get all analytics data
// @route   GET /api/analytics
// @access  Public
export const getAnalyticsData = async (req, res, next) => {
  try {
    const data = await Analytics.find({});
    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new analytics document
// @route   POST /api/analytics
// @access  Public
export const createAnalyticsData = async (req, res, next) => {
  try {
    const { title, category, dataPoints, metadata } = req.body;
    const newData = await Analytics.create({
      title,
      category,
      dataPoints,
      metadata,
    });
    res.status(201).json({
      success: true,
      data: newData,
    });
  } catch (error) {
    next(error);
  }
};
