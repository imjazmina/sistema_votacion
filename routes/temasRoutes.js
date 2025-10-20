const express = require('express');
const router = express.Router();
const temaController = require('../controllers/temasController');


router.get('/', temaController.listarTemas);
router.get('/nuevo', temaController.mostrarFormulario);
// Mostrar formulario para editar un tema existente
router.get('/:id/editar', temaController.obtenerTemaPorId);
router.post('/', temaController.crearTema);
router.put('/:id', temaController.editarTema);
router.delete('/:id', temaController.eliminarTema);
router.post('/:id/votar', temaController.votarTema);

module.exports = router;
