const mongoose = require("mongoose");

const boutiqueSchema = new mongoose.Schema(
    {
        nom:{
            type:String,
            trim:true,
            required:true
        },
        adresse:{
            type:String,
            trim:true,
            required:true
        },
        contact:{
            type:String,
            trim:true,
            required:true
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Boutique", boutiqueSchema);
