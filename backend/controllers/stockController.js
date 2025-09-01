const Stock = require('../models/Stock');
const asyncHandler = require('express-async-handler');

// @desc    Get all stocks for a user
// @route   GET /api/stocks
// @access  Private
const getStocks = asyncHandler(async (req, res) => {
  const stocks = await Stock.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json(stocks);
});

// @desc    Get single stock
// @route   GET /api/stocks/:id
// @access  Private
const getStock = asyncHandler(async (req, res) => {
  const stock = await Stock.findById(req.params.id);

  if (!stock) {
    res.status(404);
    throw new Error('Stock not found');
  }

  // Check if stock belongs to user
  if (stock.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  res.status(200).json(stock);
});

// @desc    Create new stock
// @route   POST /api/stocks
// @access  Private
const createStock = asyncHandler(async (req, res) => {
  const { categorie, produits, tissus } = req.body;

  if (!categorie || !categorie.nom || !categorie.description) {
    res.status(400);
    throw new Error('Please provide categorie with nom and description');
  }

  const stock = await Stock.create({
    categorie,
    produits: produits || [],
    tissus: tissus || [],
    user: req.user._id
  });

  res.status(201).json(stock);
});

// @desc    Update stock
// @route   PUT /api/stocks/:id
// @access  Private
const updateStock = asyncHandler(async (req, res) => {
  const stock = await Stock.findById(req.params.id);

  if (!stock) {
    res.status(404);
    throw new Error('Stock not found');
  }

  // Check if stock belongs to user
  if (stock.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const updatedStock = await Stock.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.status(200).json(updatedStock);
});

// @desc    Delete stock
// @route   DELETE /api/stocks/:id
// @access  Private
const deleteStock = asyncHandler(async (req, res) => {
  const stock = await Stock.findById(req.params.id);

  if (!stock) {
    res.status(404);
    throw new Error('Stock not found');
  }

  // Check if stock belongs to user
  if (stock.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await Stock.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: 'Stock removed' });
});

// @desc    Add product to stock
// @route   POST /api/stocks/:id/produits
// @access  Private
const addProduit = asyncHandler(async (req, res) => {
  const stock = await Stock.findById(req.params.id);

  if (!stock) {
    res.status(404);
    throw new Error('Stock not found');
  }

  if (stock.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const { nom, description, quantite, prix } = req.body;

  if (!nom || !quantite || !prix) {
    res.status(400);
    throw new Error('Please provide nom, quantite, and prix');
  }

  stock.produits.push({ nom, description, quantite, prix });
  await stock.save();

  res.status(201).json(stock);
});

// @desc    Add tissu to stock
// @route   POST /api/stocks/:id/tissus
// @access  Private
const addTissu = asyncHandler(async (req, res) => {
  const stock = await Stock.findById(req.params.id);

  if (!stock) {
    res.status(404);
    throw new Error('Stock not found');
  }

  if (stock.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const { nom, description, quantite, couleur } = req.body;

  if (!nom || !quantite) {
    res.status(400);
    throw new Error('Please provide nom and quantite');
  }

  stock.tissus.push({ nom, description, quantite, couleur });
  await stock.save();

  res.status(201).json(stock);
});

module.exports = {
  getStocks,
  getStock,
  createStock,
  updateStock,
  deleteStock,
  addProduit,
  addTissu
};
