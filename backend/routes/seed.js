const express = require('express');
const { seedData, clearData } = require('../controllers/seedController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(protect);

router.post('/', seedData);
router.delete('/', clearData);

module.exports = router;

