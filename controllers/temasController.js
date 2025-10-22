const temasModel = require('../models/temasModel');
const enlacesModel = require('../models/enlaceModel');

// Listar todos los temas con sus enlaces asociados
async function listarTemas(req, res) {
  try {
    const temas = await temasModel.obtenerTodosLosTemas();
    for (const tema of temas) {
      const enlaces = await enlacesModel.obtenerEnlacesPorTema(tema.id);
      tema.enlaces = enlaces;
    }
    res.render('temas', { temas });
  } catch (err) {
    res.render('error', { mensaje: 'Error al listar temas', error: err });
  }
}

// Mostrar formulario para CREAR tema
function mostrarFormularioCrear(req, res) {
  res.render('crear_tema', { tema: {}, enlaces: [] });
}

// Crear un tema
async function crearTema(req, res) {
  try {
    const { titulo, descripcion } = req.body;

    // Crear tema
    const temaId = await temasModel.crearTema(titulo, descripcion);

    // Guardar los enlaces si se enviaron
    const enlaces = Array.isArray(req.body.urls) ? req.body.urls : [req.body.urls];
    const descripciones = Array.isArray(req.body.descripciones) ? req.body.descripciones : [req.body.descripciones];

    for (let i = 0; i < enlaces.length; i++) {
      if (enlaces[i] && descripciones[i]) {
        await enlacesModel.crearEnlace(temaId, enlaces[i], descripciones[i]);
      }
    }

    res.redirect('/temas');
  } catch (err) {
    res.render('error', { mensaje: 'Error al crear tema', error: err });
  }
}

// Mostrar formulario para EDITAR tema
async function mostrarFormularioEditar(req, res) {
  try {
    const tema = await temasModel.obtenerTemaPorId(req.params.id);
    if (!tema) return res.render('error', { mensaje: 'Tema no encontrado' });

    const enlaces = await enlacesModel.obtenerEnlacesPorTema(req.params.id);
    tema.enlaces = enlaces;

    res.render('editar_tema', { tema, enlaces });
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

// Votar tema
async function votarTema(req, res) {
  try {
    await temasModel.votarTema(req.params.id);

    // Obtener votos actualizados del tema
    const temaActualizado = await temasModel.obtenerTemaPorId(req.params.id);

    // Si la petición es AJAX, devolver JSON
    if (req.xhr || req.headers.accept.indexOf('json') > -1) {
      return res.json({ success: true, votos: temaActualizado.votos });
    }

    // Si no es AJAX, redirigir normalmente
    res.redirect('/temas');
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}


module.exports = {
  listarTemas,
  mostrarFormularioCrear,
  crearTema,
  mostrarFormularioEditar,
  editarTema,
  eliminarTema,
  votarTema,
};
