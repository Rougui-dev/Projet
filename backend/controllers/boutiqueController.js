const Boutique = require('../models/Boutique');
const asyncHandler = require('express-async-handler');

// @desc    Get all boutiques for a user
// @route   GET /api/boutiques
// @access  Private
const getBoutiques = asyncHandler(async (req, res) => {
  const boutiques = await Boutique.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json(boutiques);
});

// @desc    Get single boutique
// @route   GET /api/boutiques/:id
// @access  Private
const getBoutique = asyncHandler(async (req, res) => {
  const boutique = await Boutique.findById(req.params.id);

  if (!boutique) {
    res.status(404);
    throw new Error('Boutique not found');
  }

  // Check if boutique belongs to user
  if (boutique.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  res.status(200).json(boutique);
});

// @desc    Create new boutique
// @route   POST /api/boutiques
// @access  Private
const createBoutique = asyncHandler(async (req, res) => {
  const { nom, adresse, contact } = req.body;

  if (!nom || !adresse || !contact) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  const boutique = await Boutique.create({
    nom,
    adresse,
    contact,
    user: req.user._id
  });

  res.status(201).json(boutique);
});

// @desc    Update boutique
// @route   PUT /api/boutiques/:id
// @access  Private
const updateBoutique = asyncHandler(async (req, res) => {
  const boutique = await Boutique.findById(req.params.id);

  if (!boutique) {
    res.status(404);
    throw new Error('Boutique not found');
  }

  // Check if boutique belongs to user
  if (boutique.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const updatedBoutique = await Boutique.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.status(200).json(updatedBoutique);
});

// @desc    Delete boutique
// @route   DELETE /api/boutiques/:id
// @access  Private
const deleteBoutique = asyncHandler(async (req, res) => {
  const boutique = await Boutique.findById(req.params.id);

  if (!boutique) {
    res.status(404);
    throw new Error('Boutique not found');
  }

  // Check if boutique belongs to user
  if (boutique.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await Boutique.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: 'Boutique removed' });
});

module.exports = {
  getBoutiques,
  getBoutique,
  createBoutique,
  updateBoutique,
  deleteBoutique
};
