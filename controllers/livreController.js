const Livre = require('../models/Livre');

// Afficher tous les livres
const index = async (req, res) => {
    try {
        const livres = await Livre.find();
        res.render('livres/index', { livres });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Afficher le formulaire de création
const nouveau = (req, res) => {
    res.render('livres/create');
};

// Créer un nouveau livre
const creer = async (req, res) => {
    try {
        const { titre, auteur, isbn, disponible } = req.body;
        const nouveauLivre = new Livre({
            titre,
            auteur,
            isbn,
            disponible: disponible === 'on'
        });
        await nouveauLivre.save();
        res.redirect('/livres');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Afficher un livre spécifique
const voir = async (req, res) => {
    try {
        const livre = await Livre.findById(req.params.id);
        if (!livre) {
            return res.status(404).send('Livre non trouvé');
        }
        res.render('livres/show', { livre });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Afficher le formulaire d'édition
const editer = async (req, res) => {
    try {
        const livre = await Livre.findById(req.params.id);
        if (!livre) {
            return res.status(404).send('Livre non trouvé');
        }
        res.render('livres/edit', { livre });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Modifier un livre
const modifier = async (req, res) => {
    try {
        const { titre, auteur, isbn, disponible } = req.body;
        await Livre.findByIdAndUpdate(req.params.id, {
            titre,
            auteur,
            isbn,
            disponible: disponible === 'on'
        });
        res.redirect('/livres');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Supprimer un livre
const supprimer = async (req, res) => {
    try {
        await Livre.findByIdAndDelete(req.params.id);
        res.redirect('/livres');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

module.exports = {
    index,
    nouveau,
    creer,
    voir,
    editer,
    modifier,
    supprimer
};