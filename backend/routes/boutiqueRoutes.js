const express = require('express');
const router = express.Router();
const {
  getBoutiques,
  getBoutique,
  createBoutique,
  updateBoutique,
  deleteBoutique
} = require('../controllers/boutiqueController');
const { protect } = require('../middlewares/authMiddleware');

router.route('/')
  .get(protect, getBoutiques)
  .post(protect, createBoutique);

router.route('/:id')
  .get(protect, getBoutique)
  .put(protect, updateBoutique)
  .delete(protect, deleteBoutique);

module.exports = router;
