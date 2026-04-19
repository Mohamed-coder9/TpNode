const express = require('express');
const router = express.Router();
const livreController = require('../controllers/livreController');

// Routes pour les livres
router.get('/', livreController.index);           // GET /livres - Liste des livres
router.get('/nouveau', livreController.nouveau);  // GET /livres/nouveau - Formulaire création
router.post('/', livreController.creer);          // POST /livres - Créer un livre
router.get('/:id', livreController.voir);         // GET /livres/:id - Voir un livre
router.get('/:id/editer', livreController.editer); // GET /livres/:id/editer - Formulaire édition
router.put('/:id', livreController.modifier);     // PUT /livres/:id - Modifier un livre
router.delete('/:id', livreController.supprimer); // DELETE /livres/:id - Supprimer un livre

module.exports = router;