const express = require('express');
const router = express.Router();

// @route   GET /api/creations
// @desc    Test route
// @access  Public
router.get('/', (req, res) => res.send('Creation route'));

module.exports = router;
