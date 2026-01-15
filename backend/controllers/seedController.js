const { seedDatabase, clearDatabase } = require('../utils/seedData');
const { AppError } = require('../utils/errors');

// @desc    Seed database with dummy data
// @route   POST /api/seed
// @access  Private
exports.seedData = async (req, res, next) => {
  try {
    const result = await seedDatabase(req.user._id);
    res.status(200).json({
      success: true,
      message: 'Database seeded successfully',
      data: result.counts
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear all user data
// @route   DELETE /api/seed
// @access  Private
exports.clearData = async (req, res, next) => {
  try {
    const result = await clearDatabase(req.user._id);
    res.status(200).json({
      success: true,
      message: result.message
    });
  } catch (error) {
    next(error);
  }
};

