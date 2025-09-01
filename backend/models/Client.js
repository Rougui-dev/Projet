const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema(
    {
        nom:{
            type:String,
            trim:true,
            required:true
        },
        prenom:{
            type:String,
            trim:true,
            required:true
        },
        email:{
            type:String,
            trim:true,
            required:true
        },
        telephone:{
            type:String,
            trim:true,
            required:true
        },
        adresse:{
            type:String,
            trim:true,
            required:true
        },
        taille:{
            type:String,
            trim:true,
            required:true
        },
        description:{
            type:String,
            trim:true,
            required:true
        },
        mesures: [{
            type: {
                type: String,
                required: true
            },
            valeur: {
                type: String,
                required: true
            }
        }],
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

module.exports = mongoose.model("Client", clientSchema);
