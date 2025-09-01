const mongoose = require("mongoose");

const comptabiliteSchema = new mongoose.Schema({
  solde: {
    type: Number,
    required: true,
    default: 0
  },
  depense: {
    type: Number,
    required: true,
    default: 0
  },
  vente: {
    type: Number,
    required: true,
    default: 0
  },
  dette: {
    type: Number,
    required: true,
    default: 0
  },
  salaire: {
    type: Number,
    required: true,
    default: 0
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Comptabilite", comptabiliteSchema);
