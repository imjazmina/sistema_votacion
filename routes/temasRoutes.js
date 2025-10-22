const express = require('express');
const router = express.Router();//para modularizar las rutas
const temaController = require('../controllers/temasController');

// Listar temas
router.get('/', temaController.listarTemas);//ejecuta la funcion listarTemas del controlador

// Crear tema
router.get('/nuevo', temaController.mostrarFormularioCrear);
router.post('/', temaController.crearTema);

// Editar tema
router.get('/:id/editar', temaController.mostrarFormularioEditar);
router.put('/:id', temaController.editarTema);

// Eliminar tema
router.delete('/:id/eliminar', temaController.eliminarTema);

// Votar tema
router.post('/:id/votar', temaController.votarTema);

module.exports = router;
