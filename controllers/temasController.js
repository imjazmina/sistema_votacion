const temasModel = require('../models/temasModel');
const enlacesModel = require('../models/enlaceModel');

// Listar todos los temas con sus enlaces asociados
async function listarTemas(req, res) {
  try {
    const temas = await temasModel.obtenerTodosLosTemas();

    // 🔹 Agregar los enlaces de cada tema
    for (const tema of temas) {
      const enlaces = await enlacesModel.obtenerEnlacesPorTema(tema.id);
      tema.enlaces = enlaces; // se adjunta la lista de enlaces al tema
    }

    res.render('temas', { temas });
  } catch (err) {
    res.render('error', { mensaje: 'Error al listar temas', error: err });
  }
}

// Mostrar formulario de nuevo tema
function mostrarFormulario(req, res) {
res.render("formulario_tema", {
    tema: {},
    enlaces: [], 
  });
}

// Crear un tema
async function crearTema(req, res) {
  try {
    const { titulo, descripcion } = req.body;
    await temasModel.crearTema(titulo, descripcion);
    res.redirect('/temas');
  } catch (err) {
    res.render('error', { mensaje: 'Error al crear tema', error: err });
  }
}

// Mostrar formulario de edición
async function obtenerTemaPorId(req, res) {
  try {
    const tema = await temasModel.obtenerTemaPorId(req.params.id);
    if (!tema) return res.render('error', { mensaje: 'Tema no encontrado' });

    // Obtener también los enlaces del tema
    const enlaces = await enlacesModel.obtenerEnlacesPorTema(req.params.id);
    tema.enlaces = enlaces;

    res.render('formulario_tema', { tema, enlaces });
  } catch (err) {
    res.render('error', { mensaje: 'Error al obtener tema', error: err });
  }
}

// Editar tema
async function editarTema(req, res) {
  try {
    const { titulo, descripcion } = req.body;
    await temasModel.editarTema(req.params.id, titulo, descripcion);
    res.redirect('/temas');
  } catch (err) {
    res.render('error', { mensaje: 'Error al editar tema', error: err });
  }
}

// Eliminar tema
async function eliminarTema(req, res) {
  try {
    await temasModel.eliminarTema(req.params.id);
    res.redirect('/temas');
  } catch (err) {
    res.render('error', { mensaje: 'Error al eliminar tema', error: err });
  }
}

// Mostrar detalle de un tema con sus enlaces
async function detalleTema(req, res) {
  try {
    const tema = await temasModel.obtenerTemaPorId(req.params.id);
    if (!tema) return res.render('error', { mensaje: 'Tema no encontrado' });

    const enlaces = await enlacesModel.obtenerEnlacesPorTema  (req.params.id);
    tema.enlaces = enlaces;

    res.redirect('/temas');
  } catch (err) {
    res.render('error', { mensaje: 'Error al mostrar detalle', error: err });
  }
}

// Votar por un tema
async function votarTema(req, res) {
  try {
    await temasModel.votarTema(req.params.id);
    res.redirect('/temas');
  } catch (err) {
    res.render('error', { mensaje: 'Error al votar por el tema', error: err });
  }
}

module.exports = {
  listarTemas,
  mostrarFormulario,
  crearTema,
  obtenerTemaPorId,
  editarTema,
  eliminarTema,
  detalleTema,
  votarTema,
};
