const mongoose = require('mongoose');

const abonneSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true,
        trim: true
    },
    prenom: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    telephone: {
        type: String,
        required: true,
        trim: true
    },
    dateInscription: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Abonne', abonneSchema);
