const enlaceModel = require('../models/enlaceModel');

// Crear un nuevo enlace asociado a un tema
async function crearEnlace(req, res) {
  try {
    const { tema_id, url, descripcion } = req.body;

    if (!tema_id || !url) {
      return res.status(400).json({ error: 'Los campos tema_id y url son obligatorios.' });
    }

    const nuevoEnlace = await enlaceModel.crearEnlace(tema_id, url, descripcion);
    res.status(201).json(nuevoEnlace);
  } catch (error) {
    console.error('Error al crear enlace:', error);
    res.status(500).json({ error: 'Error al crear el enlace.' });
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
    res.status(500).json({ error: 'Error al obtener los enlaces.' });
  }
}

// Actualizar un enlace
async function actualizarEnlace(req, res) {
  try {
    const { id } = req.params;
    const { url, descripcion } = req.body;

    await enlaceModel.actualizarEnlace(id, url, descripcion);
    res.status(200).json({ message: 'Enlace actualizado correctamente' });
  } catch (error) {
    console.error('Error al actualizar enlace:', error);
    res.status(500).json({ error: 'Error al actualizar el enlace.' });
  }
}

// Eliminar un enlace
async function eliminarEnlace(req, res) {
  try {
    const { id } = req.params;
    await enlaceModel.eliminarEnlace(id);
    res.status(200).json({ message: 'Enlace eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar enlace:', error);
    res.status(500).json({ error: 'Error al eliminar el enlace.' });
  }
}

// ✅ Votar un enlace
async function votarEnlace(req, res) {
  try {
    const { id } = req.params;
    await enlaceModel.votarEnlace(id);
    res.status(200).json({ message: 'Voto registrado correctamente' });
  } catch (error) {
    console.error('Error al votar enlace:', error);
    res.status(500).json({ error: 'Error al votar el enlace.' });
  }
}

module.exports = {
  crearEnlace,
  obtenerEnlacesPorTema,
  actualizarEnlace,
  eliminarEnlace,
  votarEnlace,
};
