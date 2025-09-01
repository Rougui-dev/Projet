const Commande = require('../models/Commande');
const asyncHandler = require('express-async-handler');

// @desc    Get all commandes for a user
// @route   GET /api/commandes
// @access  Private
const getCommandes = asyncHandler(async (req, res) => {
  const commandes = await Commande.find({ user: req.user._id })
    .populate('client', 'nom prenom email')
    .populate('boutique', 'nom')
    .sort({ createdAt: -1 });
  res.status(200).json(commandes);
});

// @desc    Get single commande
// @route   GET /api/commandes/:id
// @access  Private
const getCommande = asyncHandler(async (req, res) => {
  const commande = await Commande.findById(req.params.id)
    .populate('client', 'nom prenom email telephone')
    .populate('boutique', 'nom adresse')
    .populate('produits.produit');

  if (!commande) {
    res.status(404);
    throw new Error('Commande not found');
  }

  // Check if commande belongs to user
  if (commande.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  res.status(200).json(commande);
});

// @desc    Create new commande
// @route   POST /api/commandes
// @access  Private
const createCommande = asyncHandler(async (req, res) => {
  const { numero, client, produits, montantTotal, avance, statut, dateLivraison, boutique } = req.body;

  if (!numero || !client || !produits || !montantTotal || !dateLivraison || !boutique) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  const commande = await Commande.create({
    numero,
    client,
    produits,
    montantTotal,
    avance,
    statut,
    dateLivraison,
    boutique,
    user: req.user._id
  });

  res.status(201).json(commande);
});

// @desc    Update commande
// @route   PUT /api/commandes/:id
// @access  Private
const updateCommande = asyncHandler(async (req, res) => {
  const commande = await Commande.findById(req.params.id);

  if (!commande) {
    res.status(404);
    throw new Error('Commande not found');
  }

  // Check if commande belongs to user
  if (commande.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const updatedCommande = await Commande.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.status(200).json(updatedCommande);
});

// @desc    Delete commande
// @route   DELETE /api/commandes/:id
// @access  Private
const deleteCommande = asyncHandler(async (req, res) => {
  const commande = await Commande.findById(req.params.id);

  if (!commande) {
    res.status(404);
    throw new Error('Commande not found');
  }

  // Check if commande belongs to user
  if (commande.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await Commande.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: 'Commande removed' });
});

module.exports = {
  getCommandes,
  getCommande,
  createCommande,
  updateCommande,
  deleteCommande
};
