const Resource = require('../models/Resource');

// @desc    Get all resources
// @route   GET /api/resources
// @access  Public
exports.getResources = async (req, res, next) => {
  try {
    const { category, type, tags } = req.query;
    
    const query = { isActive: true };
    
    if (category) query.category = category;
    if (type) query.type = type;
    if (tags) query.tags = { $in: tags.split(',') };

    const resources = await Resource.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: resources.length,
      resources
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get emergency resources
// @route   GET /api/resources/emergency
// @access  Public
exports.getEmergencyResources = async (req, res, next) => {
  try {
    const resources = await Resource.find({ 
      emergencyResource: true,
      isActive: true 
    });

    res.status(200).json({
      success: true,
      resources,
      contacts: {
        hotline: process.env.EMERGENCY_HOTLINE || '988',
        textLine: process.env.EMERGENCY_TEXT || '741741',
        emergency: '911'
      }
    });
  } catch (error) {
    next(error);
  }
};