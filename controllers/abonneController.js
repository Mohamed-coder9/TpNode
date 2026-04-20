const Abonne = require('../models/Abonne');

module.exports = {
    index: async (req, res) => {
        try {
            const abonnes = await Abonne.find().sort({ dateInscription: -1 });
            res.render('abonnes/index', { abonnes });
        } catch (err) {
            console.error(err);
            res.status(500).send('Erreur lors du chargement des abonnés');
        }
    },

    nouveau: (req, res) => {
        res.render('abonnes/create');
    },

    creer: async (req, res) => {
        try {
            const { nom, prenom, email, telephone, dateInscription } = req.body;
            await Abonne.create({ nom, prenom, email, telephone, dateInscription });
            res.redirect('/abonnes');
        } catch (err) {
            console.error(err);
            res.status(400).send('Erreur lors de la création de l\'abonné');
        }
    },

    voir: async (req, res) => {
        try {
            const abonne = await Abonne.findById(req.params.id);
            if (!abonne) {
                return res.status(404).send('Abonné non trouvé');
            }
            res.render('abonnes/show', { abonne });
        } catch (err) {
            console.error(err);
            res.status(500).send('Erreur lors du chargement de l\'abonné');
        }
    },

    editer: async (req, res) => {
        try {
            const abonne = await Abonne.findById(req.params.id);
            if (!abonne) {
                return res.status(404).send('Abonné non trouvé');
            }
            res.render('abonnes/edit', { abonne });
        } catch (err) {
            console.error(err);
            res.status(500).send('Erreur lors du chargement du formulaire de modification');
        }
    },

    modifier: async (req, res) => {
        try {
            const { nom, prenom, email, telephone, dateInscription } = req.body;
            const abonne = await Abonne.findByIdAndUpdate(
                req.params.id,
                { nom, prenom, email, telephone, dateInscription },
                { new: true, runValidators: true }
            );
            if (!abonne) {
                return res.status(404).send('Abonné non trouvé');
            }
            res.redirect(`/abonnes/${abonne._id}`);
        } catch (err) {
            console.error(err);
            res.status(400).send('Erreur lors de la modification de l\'abonné');
        }
    },

    supprimer: async (req, res) => {
        try {
            await Abonne.findByIdAndDelete(req.params.id);
            res.redirect('/abonnes');
        } catch (err) {
            console.error(err);
            res.status(500).send('Erreur lors de la suppression de l\'abonné');
        }
    }
};
