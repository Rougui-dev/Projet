const asyncHandler = require('express-async-handler');
const Parametres = require('../models/Parametres');
const User = require('../models/User');

// @desc    Obtenir les formules d'abonnement
// @route   GET /api/parametres/plans
// @access  Public
const getPlans = asyncHandler(async (req, res) => {
  const plans = [
    {
      nom: "Plan Indépendant",
      cible: "Entrepreneurs",
      prix: "50 000 GNF/mois",
      commandes: "50 Commandes",
    },
    {
      nom: "Plan Croissance",
      cible: "Moyennes Entreprises",
      prix: "100 000 GNF/mois",
      commandes: "100 Commandes",
    },
    {
      nom: "Plan Excellence",
      cible: "Grandes Entreprises",
      prix: "200 000 GNF/mois",
      commandes: "200 Commandes",
    },
  ];

  res.status(200).json(plans);
});

// @desc    Sélectionner une formule d'abonnement
// @route   POST /api/parametres/select-plan
// @access  Private
const selectPlan = asyncHandler(async (req, res) => {
  const { plan } = req.body;

  if (!plan || !plan.nom) {
    res.status(400);
    throw new Error('Formule non spécifiée');
  }

  // Trouver ou créer les paramètres de l'utilisateur
  let parametres = await Parametres.findOne({ user: req.user._id });

  if (!parametres) {
    parametres = new Parametres({
      boutique: {
        adresse: '',
        description: '',
        contact: req.user.numero,
      },
      mesures: [],
      abonnement: {
        type: plan.nom,
        dateExpiration: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 jours
      },
      alertes: {},
      user: req.user._id,
    });
  } else {
    parametres.abonnement.type = plan.nom;
    parametres.abonnement.dateExpiration = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  }

  await parametres.save();

  res.status(200).json({
    message: `Formule ${plan.nom} sélectionnée avec succès`,
    abonnement: parametres.abonnement,
  });
});

// @desc    Initier le paiement Orange Money
// @route   POST /api/parametres/paiement
// @access  Private
const initiatePaiement = asyncHandler(async (req, res) => {
  const { numeroOrange, plan } = req.body;

  if (!numeroOrange || !plan || !plan.nom) {
    res.status(400);
    throw new Error('Numéro Orange Money et formule requis');
  }

  // Validation basique du numéro
  const numeroRegex = /^[0-9]{9,10}$/;
  if (!numeroRegex.test(numeroOrange)) {
    res.status(400);
    throw new Error('Numéro Orange Money invalide');
  }

  // Simuler l'appel à l'API Orange Money (remplacer par l'API réelle)
  // Ici, on simule une réponse de succès
  const paiementResponse = {
    status: 'success',
    transactionId: `TXN${Date.now()}`,
    message: `Paiement de ${plan.prix} initié pour ${plan.nom} avec le numéro ${numeroOrange}`,
  };

  // Mettre à jour l'abonnement après paiement réussi
  let parametres = await Parametres.findOne({ user: req.user._id });
  if (parametres) {
    parametres.abonnement.type = plan.nom;
    parametres.abonnement.dateExpiration = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await parametres.save();
  }

  res.status(200).json(paiementResponse);
});

// @desc    Obtenir les paramètres de l'utilisateur
// @route   GET /api/parametres
// @access  Private
const getParametres = asyncHandler(async (req, res) => {
  const parametres = await Parametres.findOne({ user: req.user._id });

  if (!parametres) {
    res.status(404);
    throw new Error('Paramètres non trouvés');
  }

  res.status(200).json(parametres);
});

// @desc    Mettre à jour les paramètres
// @route   PUT /api/parametres
// @access  Private
const updateParametres = asyncHandler(async (req, res) => {
  const { boutique, mesures, alertes } = req.body;

  let parametres = await Parametres.findOne({ user: req.user._id });

  if (!parametres) {
    parametres = new Parametres({
      boutique,
      mesures,
      abonnement: { type: 'Indépendant', dateExpiration: new Date() },
      alertes,
      user: req.user._id,
    });
  } else {
    if (boutique) parametres.boutique = boutique;
    if (mesures) parametres.mesures = mesures;
    if (alertes) parametres.alertes = alertes;
  }

  await parametres.save();

  res.status(200).json(parametres);
});

module.exports = {
  getPlans,
  selectPlan,
  initiatePaiement,
  getParametres,
  updateParametres,
};
