const mongoose = require("mongoose");

const stockSchema = new mongoose.Schema({
  categorie: {
    nom: {
      type: String,
      trim: true,
      required: true,
    },
    description: {
      type: String,
      trim: true,
      required: true,
    }
  },
  produits: [{
    nom: {
      type: String,
      trim: true,
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    quantite: {
      type: Number,
      required: true,
      default: 0
    },
    prix: {
      type: Number,
      required: true
    }
  }],
  tissus: [{
    nom: {
      type: String,
      trim: true,
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    quantite: {
      type: Number,
      required: true,
      default: 0
    },
    couleur: {
      type: String,
      trim: true,
    }
  }],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Stock", stockSchema);
