const express = require('express');
const router = express.Router();
const {
  getResources,
  getEmergencyResources
} = require('../controllers/resourceController');

router.get('/', getResources);
router.get('/emergency', getEmergencyResources);

module.exports = router;