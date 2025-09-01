const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  nom: {
    type: String,
    trim: true,
    required: [true, "Le nom est requis"],
  },
  prenom: {
    type: String,
    trim: true,
    required: [true, "Le prénom est requis"],
  },
  email: {
    type: String,
    trim: true,
    required: [true, "l'adresse email est requise"],
    lowercase: true,
    unique: true,
    match: [/^\S+@\S+\.\S+$/, "Veuillez entrer une adresse email valide"],
  },
  password: {
    type: String,
    required: [true, "le mot de passe est requis"],
    minlength: [6, "le mot de passe doit contenir au moins 6 caractères"],
  },
    NomAtelier: {
    type: String,
    trim: true,
    required: [true, "Le nom de l'atelier est requis"],
  },
    DescriptionAtelier: {
    type: String,
    trim: true,
    required: [true, "La description de l'atelier est requise"],
  },

    numero: {
    type: String,
    trim: true,
    required: [true, "Le numéro de téléphone est requis"],
  },

  adresse: {
    type: String,
    trim: true,
    required: [true, "L'adresse est requise"],
  },
  resetPasswordToken: String,
  resetPasswordExpire: Date,


});

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare passwords
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
