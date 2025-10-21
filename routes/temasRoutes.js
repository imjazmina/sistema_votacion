const express = require('express');
const router = express.Router();
const temaController = require('../controllers/temasController');

// Listar temas
router.get('/', temaController.listarTemas);

// Nuevo tema
router.get('/nuevo', temaController.mostrarFormulario);
router.post('/', temaController.crearTema);

// Editar tema
router.get('/:id/editar', temaController.obtenerTemaPorId);
router.put('/:id', temaController.editarTema);

// Ver detalle (con enlaces)
router.get('/:id', temaController.detalleTema);

// Eliminar tema
router.delete('/:id/eliminar', temaController.eliminarTema);
// Votar por un tema
router.post('/:id/votar', temaController.votarTema);


module.exports = router;
