const mongoose = require("mongoose");

const commandeSchema = new mongoose.Schema({
  numero: {
    type: String,
    trim: true,
    required: true,
    unique: true
  },
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: true,
  },
  produits: [{
    produit: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Stock.produits',
    },
    nom: {
      type: String,
      required: true
    },
    quantite: {
      type: Number,
      required: true,
    },
    prix: {
      type: Number,
      required: true,
    },
    taille: {
      type: String,
      trim: true,
    }
  }],
  montantTotal: {
    type: Number,
    required: true,
  },
  avance: {
    type: Number,
    default: 0,
  },
  statut: {
    type: String,
    enum: ['Planifié', 'Production', 'Terminé', 'Livré', 'Retard'],
    default: 'Planifié'
  },
  dateDebutProduction: {
    type: Date,
  },
  dateLivraison: {
    type: Date,
    required: true,
  },
  boutique: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Boutique',
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Commande", commandeSchema);
