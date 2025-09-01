const express = require('express');
const router = express.Router();
const {
  getComptabilite,
  createOrUpdateComptabilite,
  updateComptabiliteField
} = require('../controllers/comptabiliteController');

const { protect } = require('../middlewares/authMiddleware');

// All routes are protected
router.route('/').get(protect, getComptabilite).post(protect, createOrUpdateComptabilite);
router.route('/:field').put(protect, updateComptabiliteField);

module.exports = router;
