const mongoose = require("mongoose");

const parametresSchema = new mongoose.Schema({
  boutique: {
    adresse: {
      type: String,
      trim: true,
      required: true,
    },
    description: {
      type: String,
      trim: true,
      required: true,
    },
    contact: {
      type: String,
      trim: true,
      required: true,
    }
  },
  mesures: [{
    type: {
      type: String,
      required: true
    },
    details: {
      type: String,
      required: true
    }
  }],
  abonnement: {
    type: {
      type: String,
      enum: ['Indépendant', 'Croissance', 'Excellence'],
      required: true
    },
    dateExpiration: {
      type: Date,
      required: true
    }
  },
  alertes: {
    stockFaible: {
      type: Boolean,
      default: true
    },
    commandesRetard: {
      type: Boolean,
      default: true
    },
    paiements: {
      type: Boolean,
      default: true
    }
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Parametres", parametresSchema);
