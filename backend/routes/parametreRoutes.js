const express = require('express');
const router = express.Router();

// @route   GET /api/parametres
// @desc    Test route
// @access  Public
router.get('/', (req, res) => res.send('Parametre route'));

module.exports = router;
