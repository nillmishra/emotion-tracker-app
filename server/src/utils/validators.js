const { body, param, query } = require('express-validator');

// Auth validators
const registerValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  
  body('email')
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),
  
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .matches(/\d/).withMessage('Password must contain at least one number')
];

const loginValidator = [
  body('email')
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Password is required')
];

// Chat validators
const sendMessageValidator = [
  body('message')
    .trim()
    .notEmpty().withMessage('Message cannot be empty')
    .isLength({ max: 2000 }).withMessage('Message too long (max 2000 characters)'),
  
  body('conversationId')
    .optional()
    .isMongoId().withMessage('Invalid conversation ID')
];

// Mood validators
const createMoodValidator = [
  body('mood')
    .isInt({ min: 1, max: 10 }).withMessage('Mood must be between 1 and 10'),
  
  body('emotions')
    .optional()
    .isArray().withMessage('Emotions must be an array'),
  
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 2000 }).withMessage('Notes too long (max 2000 characters)'),
  
  body('sleepHours')
    .optional()
    .isFloat({ min: 0, max: 24 }).withMessage('Sleep hours must be between 0 and 24')
];

// User profile validators
const updateProfileValidator = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  
  body('phoneNumber')
    .optional()
    .matches(/^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/)
    .withMessage('Invalid phone number format'),
  
  body('dateOfBirth')
    .optional()
    .isISO8601().withMessage('Invalid date format'),
  
  body('gender')
    .optional()
    .isIn(['male', 'female', 'other', 'prefer not to say'])
    .withMessage('Invalid gender option')
];

// Query validators
const paginationValidator = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
];

// Param validators
const mongoIdValidator = [
  param('id')
    .isMongoId().withMessage('Invalid ID format')
];

module.exports = {
  registerValidator,
  loginValidator,
  sendMessageValidator,
  createMoodValidator,
  updateProfileValidator,
  paginationValidator,
  mongoIdValidator
};