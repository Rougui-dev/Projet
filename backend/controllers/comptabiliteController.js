const Comptabilite = require('../models/Comptablilite');
const asyncHandler = require('express-async-handler');

// @desc    Get comptabilite for a user
// @route   GET /api/comptabilite
// @access  Private
const getComptabilite = asyncHandler(async (req, res) => {
  const comptabilite = await Comptabilite.findOne({ user: req.user._id });

  if (!comptabilite) {
    res.status(404);
    throw new Error('Comptabilite not found');
  }

  res.status(200).json(comptabilite);
});

// @desc    Create or update comptabilite
// @route   POST /api/comptabilite
// @access  Private
const createOrUpdateComptabilite = asyncHandler(async (req, res) => {
  const { solde, depense, vente, dette, salaire } = req.body;

  const existingComptabilite = await Comptabilite.findOne({ user: req.user._id });

  if (existingComptabilite) {
    // Update existing
    const updatedComptabilite = await Comptabilite.findByIdAndUpdate(
      existingComptabilite._id,
      { solde, depense, vente, dette, salaire },
      { new: true, runValidators: true }
    );
    res.status(200).json(updatedComptabilite);
  } else {
    // Create new
    const comptabilite = await Comptabilite.create({
      solde: solde || 0,
      depense: depense || 0,
      vente: vente || 0,
      dette: dette || 0,
      salaire: salaire || 0,
      user: req.user._id
    });
    res.status(201).json(comptabilite);
  }
});

// @desc    Update specific field
// @route   PUT /api/comptabilite/:field
// @access  Private
const updateComptabiliteField = asyncHandler(async (req, res) => {
  const { field } = req.params;
  const { value } = req.body;

  const allowedFields = ['solde', 'depense', 'vente', 'dette', 'salaire'];

  if (!allowedFields.includes(field)) {
    res.status(400);
    throw new Error('Invalid field');
  }

  const comptabilite = await Comptabilite.findOne({ user: req.user._id });

  if (!comptabilite) {
    res.status(404);
    throw new Error('Comptabilite not found');
  }

  comptabilite[field] = value;
  await comptabilite.save();

  res.status(200).json(comptabilite);
});

module.exports = {
  getComptabilite,
  createOrUpdateComptabilite,
  updateComptabiliteField
};
