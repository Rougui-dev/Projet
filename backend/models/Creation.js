const mongoose = require("mongoose");

const creationSchema = new mongoose.Schema(
    {
        nom:{
            type:String,
            trim:true,
            required:true
        },
        prix:{
            type:Number,
            required:true
        },
        description: {
            type: String,
            trim: true
        },
        categorie: {
            type: String,
            trim: true
        },
        images: [{
            type: String
        }],
        disponible: {
            type: Boolean,
            default: true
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

module.exports = mongoose.model("Creation", creationSchema);
