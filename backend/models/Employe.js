const mongoose = require("mongoose");

const employeSchema = new mongoose.Schema({
  nom: {
    type: String,
    trim: true,
    required: true,
  },
  prenom: {
    type: String,
    trim: true,
    required: true,
  },
  contact: {
    type: String,
    trim: true,
    required: true,
  },
  poste: {
    type: String,
    trim: true,
    required: true,
  },
  typePaiement: {
    type: String,
    trim: true,
    required: true,
  },
  dernierPaiement: {
    type: Date,
    required: true,
  },
  salaire: {
    type: Number,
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

module.exports = mongoose.model("Employe", employeSchema);
