const express = require('express');
const router = express.Router();
const enlaceController = require('../controllers/enlaceController');

router.get('/:tema_id', enlaceController.obtenerEnlacesPorTema);
router.post('/', enlaceController.crearEnlace);
router.put('/:id', enlaceController.actualizarEnlace);
router.delete('/:id', enlaceController.eliminarEnlace);
router.post('/:tema_id/votar', enlaceController.votarEnlace);

module.exports = router;