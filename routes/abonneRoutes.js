const express = require('express');
const router = express.Router();
const abonneController = require('../controllers/abonneController');

router.get('/', abonneController.index);
router.get('/nouveau', abonneController.nouveau);
router.post('/', abonneController.creer);
router.get('/:id', abonneController.voir);
router.get('/:id/editer', abonneController.editer);
router.put('/:id', abonneController.modifier);
router.delete('/:id', abonneController.supprimer);

module.exports = router;
