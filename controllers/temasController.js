const temasModel = require('../models/temasModel');
const enlacesModel = require('../models/enlaceModel');

// Listar todos los temas con sus enlaces asociados
async function listarTemas(req, res) {
  try {
    const temas = await temasModel.obtenerTodosLosTemas();//espera el resultado de del modelo de forma asincrona
    for (const tema of temas) {
      const enlaces = await enlacesModel.obtenerEnlacesPorTema(tema.id);
      tema.enlaces = enlaces;//agrega al objeto tema una nueva propiedad llamada enlaces
    }
    res.status(200).render('temas', { temas });//devuelve el objeto temas
  } catch (err) {
    res.status(500).render('error', { mensaje: 'Error al listar temas', error: err });
  }
}

// Mostrar formulario para CREAR tema
function mostrarFormularioCrear(req, res) {
  res.render('crear_tema', { tema: {}, enlaces: [] });// array de enlaces
}

// Crear un tema
async function crearTema(req, res) {
  try {
    const { titulo, descripcion } = req.body;//trae del form el titulo y la descripcion

    // Crear tema
    const temaId = await temasModel.crearTema(titulo, descripcion);

    // Guardar los enlaces si se enviaron
    const enlaces = Array.isArray(req.body.urls) ? req.body.urls : [req.body.urls];// si hay varias url guarda un array sino un string
    const descripciones = Array.isArray(req.body.descripciones) ? req.body.descripciones : [req.body.descripciones];

    //por cada par enlace, crea un registro en la base de datos asociado al temaId recién creado.
    for (let i = 0; i < enlaces.length; i++) {
      if (enlaces[i] && descripciones[i]) {
        await enlacesModel.crearEnlace(temaId, enlaces[i], descripciones[i]);
      }
    }

    res.status(201).redirect('/temas');
  } catch (err) {
    res.status(500).render('error', { mensaje: 'Error al crear tema', error: err });
  }
}

// Mostrar formulario para EDITAR tema
async function mostrarFormularioEditar(req, res) {
  try {
    const tema = await temasModel.obtenerTemaPorId(req.params.id);
    if (!tema) return res.render('error', { mensaje: 'Tema no encontrado' });

    const enlaces = await enlacesModel.obtenerEnlacesPorTema(req.params.id);
    tema.enlaces = enlaces;

    res.status(200).render('editar_tema', { tema, enlaces });
  } catch (err) {
    res.status(500).render('error', { mensaje: 'Error al obtener tema', error: err });
  }
}

// Editar tema
async function editarTema(req, res) {
  try {
    const { titulo, descripcion } = req.body;
    await temasModel.editarTema(req.params.id, titulo, descripcion);
    res.status(200).redirect('/temas');
  } catch (err) {
    res.status(500).render('error', { mensaje: 'Error al editar tema', error: err });
  }
}

// Eliminar tema
async function eliminarTema(req, res) {
  try {
    await temasModel.eliminarTema(req.params.id);
    res.status(200).redirect('/temas');
  } catch (err) {
    res.status(500).render('error', { mensaje: 'Error al eliminar tema', error: err });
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
      return res.json({ success: true, votos: temaActualizado.votos });//actualiza el número de votos en pantalla.
    }

    // Si no es AJAX, redirigir normalmente
    res.status(200).redirect('/temas');
  } catch (err) {
    res.status(500).render('error', { mensaje: 'Error al eliminar tema', error: err });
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
