const express = require('express');
const router = express.Router();
const plantaController = require('../controllers/plantaController');

router.get('/', plantaController.getPlants);
router.post('/', plantaController.createPlant);
router.put('/:id', plantaController.updatePlant);
router.delete('/:id', plantaController.deletePlant);

module.exports = router;
