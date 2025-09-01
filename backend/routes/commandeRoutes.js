const express = require('express');
const router = express.Router();
const {
  getCommandes,
  getCommande,
  createCommande,
  updateCommande,
  deleteCommande
} = require('../controllers/commandeController');

const { protect } = require('../middlewares/authMiddleware');

// All routes are protected
router.route('/').get(protect, getCommandes).post(protect, createCommande);
router.route('/:id').get(protect, getCommande).put(protect, updateCommande).delete(protect, deleteCommande);

module.exports = router;
