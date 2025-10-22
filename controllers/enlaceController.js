const enlaceModel = require('../models/enlaceModel');

// Crear un nuevo enlace asociado a un tema
async function crearEnlace(req, res) {
  try {
    const { tema_id, url, descripcion } = req.body;

    if (!tema_id || !url) {
      return res.status(400).json({ error: 'Los campos tema_id y url son obligatorios.' });
    }

    await enlaceModel.crearEnlace(tema_id, url, descripcion);
    res.status(201).redirect(`/temas/${tema_id}/editar`);
  } catch (error) {
    console.error('Error al crear enlace:', error);
    res.status(500).render('error', { mensaje: 'Error al crear tema', error: err });
  }
}

// Obtener todos los enlaces de un tema
async function obtenerEnlacesPorTema(req, res) {
  try {
    const { tema_id } = req.params;
    const enlaces = await enlaceModel.obtenerEnlacesPorTema(tema_id);
    res.status(200).json(enlaces);
  } catch (error) {
    console.error('Error al obtener enlaces:', error);
    res.status(500).render('error', { mensaje: 'Error al obtener enlace por tema', error: err });
  }
}

// Actualizar un enlace
async function actualizarEnlace(req, res) {
  try {
    const { id } = req.params;
    const { url, descripcion, tema_id } = req.body;

    await enlaceModel.actualizarEnlace(id, url, descripcion);
    res.status(200).redirect(`/temas/${tema_id}/editar`);
  } catch (error) {
    console.error('Error al actualizar enlace:', error);
    res.status(500).render('error', { mensaje: 'Error al eliminar tema', error: err });
  }
}

async function eliminarEnlace(req, res) {
  try {
    const { id } = req.params;
    const { tema_id } = req.body; // obtén el tema_id del input hidden
    await enlaceModel.eliminarEnlace(id);
    res.status(200).redirect(`/temas/${tema_id}/editar`); // redirige de nuevo a la edición del tema
  } catch (error) {
    console.error('Error al eliminar enlace:', error);
    res.status(500).render('error', { mensaje: 'Error al eliminar enlace', error: err });
  }
}


// Votar un enlace
async function votarEnlace(req, res) {
  try {
    const { id } = req.params;
    const { tema_id } = req.body;

    // Incrementar votos
    await enlaceModel.votarEnlace(id);

    // Obtener enlace actualizado
    const enlaceActualizado = await enlaceModel.obtenerEnlacePorId(id);

    // Si es una petición AJAX o JSON
    if (req.xhr || req.headers.accept.indexOf('json') > -1) {
      return res.json({ success: true, votos: enlaceActualizado.votos });
    }

    // Si no es AJAX, redirigir
    res.status(200).redirect(`/temas/${tema_id}/editar`);
  } catch (err) {
    res.status(500).render('error', { mensaje: 'Error al votar al enlace', error: err });
  }
}

module.exports = {
  crearEnlace,
  obtenerEnlacesPorTema,
  actualizarEnlace,
  eliminarEnlace,
  votarEnlace,
};