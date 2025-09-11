const { error } = require("console");
const Commande = require("../models/Commande");
const asyncHandler = require("express-async-handler");
const path = require("path");

// @desc    Get all commandes for a user
// @route   GET /api/commandes
// @access  Private
const getCommandes = asyncHandler(async (req, res) => {
  const commandes = await Commande.find({ user: req.user._id }).sort({
    createdAt: -1,
  });
  res.status(200).json(commandes);
});

// @desc    Get single commande
// @route   GET /api/commandes/:id
// @access  Private
const getCommande = asyncHandler(async (req, res) => {
  const commande = await Commande.findById(req.params.id);

  if (!commande) {
    res.status(404);
    throw new Error("Commande not found");
  }

  // Check if commande belongs to user
  if (commande.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  res.status(200).json(commande);
});

// @desc    Create new commande
// @route   POST /api/commandes
// @access  Private
const createCommande = asyncHandler(async (req, res) => {
  try {
    console.log("donnee", req.body);

    const {
      client,
      montant,
      avance,
      depense,
      debut,
      livraison,
      statut,
      description,
      produit,
    } = req.body;
    if (!client || !montant || !livraison) {
      res.status(400);
      throw new Error("Veuillez fournir tous les champs requis");
    }

    // Gérer les fichiers uploadés
    let modeleUrl = null;
    let tissuUrl = null;

    // Dans createCommande et updateCommande :
    if (req.files.modele && req.files.modele.length > 0) {
      modeleUrl = `/uploads/${req.files.modele[0].filename}`;
    }
    if (req.files.tissu && req.files.tissu.length > 0) {
      tissuUrl = `/uploads/${req.files.tissu[0].filename}`;
    }

    const commande = await Commande.create({
      client,
      modele: modeleUrl,
      tissu: tissuUrl,
      montant: parseFloat(montant),
      avance: parseFloat(avance) || 0,
      depense: parseFloat(depense) || 0,
      debut: debut ? new Date(debut) : null,
      livraison: new Date(livraison),
      statut: statut || "En cours",
      description: description || "",
      produit: produit || "",
      user: req.user._id,
    });

    res.status(201).json(commande);
  } catch (error) {
    console.log("Erreur:", error);
  }
});

// @desc    Update commande
// @route   PUT /api/commandes/:id
// @access  Private
const updateCommande = asyncHandler(async (req, res) => {
  const commande = await Commande.findById(req.params.id);

  if (!commande) {
    res.status(404);
    throw new Error("Commande not found");
  }

  // Check if commande belongs to user
  if (commande.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  const {
    client,
    montant,
    avance,
    depense,
    debut,
    livraison,
    statut,
    description,
    produit,
  } = req.body;

  // Gérer les fichiers uploadés
  let updateData = {
    client,
    montant: parseFloat(montant),
    avance: parseFloat(avance) || 0,
    depense: parseFloat(depense) || 0,
    debut: debut ? new Date(debut) : null,
    livraison: new Date(livraison),
    statut,
    description,
    produit: produit || "",
  };

  // Ajouter les nouveaux fichiers si uploadés
  if (req.files && req.files.modele && req.files.modele.length > 0) {
    updateData.modele = `/uploads/${req.files.modele[0].filename}`;
  }
  if (req.files && req.files.tissu && req.files.tissu.length > 0) {
    updateData.tissu = `/uploads/${req.files.tissu[0].filename}`;
  }

  const updatedCommande = await Commande.findByIdAndUpdate(
    req.params.id,
    updateData,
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
    throw new Error("Commande not found");
  }

  // Check if commande belongs to user
  if (commande.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  await Commande.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: "Commande supprimée" });
});

// @desc    Marquer le reste comme payé
// @route   PUT /api/commandes/:id/payer-reste
// @access  Private
const payerReste = asyncHandler(async (req, res) => {
  const commande = await Commande.findById(req.params.id);

  if (!commande) {
    res.status(404);
    throw new Error("Commande not found");
  }

  // Check if commande belongs to user
  if (commande.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  const updatedCommande = await Commande.findByIdAndUpdate(
    req.params.id,
    {
      avance: commande.montant,
      statut: "Payé",
    },
    { new: true, runValidators: true }
  );

  res.status(200).json(updatedCommande);
});

module.exports = {
  getCommandes,
  getCommande,
  createCommande,
  updateCommande,
  deleteCommande,
  payerReste,
};
