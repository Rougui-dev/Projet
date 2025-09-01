const express = require('express');
const router = express.Router();
const {
  getStocks,
  getStock,
  createStock,
  updateStock,
  deleteStock,
  addProduit,
  addTissu
} = require('../controllers/stockController');

const { protect } = require('../middlewares/authMiddleware');

// All routes are protected
router.route('/').get(protect, getStocks).post(protect, createStock);
router.route('/:id').get(protect, getStock).put(protect, updateStock).delete(protect, deleteStock);
router.route('/:id/produits').post(protect, addProduit);
router.route('/:id/tissus').post(protect, addTissu);

module.exports = router;
