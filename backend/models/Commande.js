const mongoose = require("mongoose");

const commandeSchema = new mongoose.Schema({
  numero: {
    type: String,
    trim: true,
    required: true,
    unique: true,
    default: function() {
      return 'CMD-' + Date.now();
    }
  },
  client: {
    type: String,
    required: true,
    trim: true
  },
  modele: {
    type: String, // URL de l'image uploadée
    default: null
  },
  tissu: {
    type: String, // URL de l'image uploadée
    default: null
  },
  montant: {
    type: Number,
    required: true,
  },
  avance: {
    type: Number,
    default: 0,
  },
  depense: {
    type: Number,
    default: 0,
  },
  reste: {
    type: Number,
    default: function() {
      return this.montant - this.avance;
    }
  },
  debut: {
    type: Date,
  },
  livraison: {
    type: Date,
    required: true,
  },
  statut: {
    type: String,
    enum: ['En cours', 'En attente', 'Livré', 'Annulé', 'Payé'],
    default: 'En cours'
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  produit: {
    type: String,
    trim: true,
    default: ''
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Calcul automatique du reste avant sauvegarde
commandeSchema.pre('save', function(next) {
  this.reste = this.montant - this.avance;
  next();
});

module.exports = mongoose.model("Commande", commandeSchema);
