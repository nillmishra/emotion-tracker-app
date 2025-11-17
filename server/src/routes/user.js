const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validation');
const { protect } = require('../middleware/auth');
const {
  getProfile,
  updateProfile,
  deleteAccount,
  changePassword
} = require('../controllers/userController');

router.use(protect);

router.get('/profile', getProfile);
router.put('/profile', [
  body('name').optional().isLength({ min: 2, max: 50 }),
  validate
], updateProfile);

router.put('/change-password', [
  body('currentPassword').notEmpty(),
  body('newPassword').isLength({ min: 6 }),
  validate
], changePassword);

router.delete('/account', deleteAccount);

module.exports = router;