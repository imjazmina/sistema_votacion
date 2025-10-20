const temaModel = require("../models/temasModel");

// mostrar todos los temas
async function listarTemas(req, res) {
  try {
    const temas = await temaModel.obtenerTemas();
    res.render('temas', { temas }); // vista ejs: views/temas/lista.ejs
  } catch (error) {
    res.status(500).send('Error al obtener los temas: ' + error.message);
  }
}

// mostrar formulario para que??
function mostrarFormulario(req, res) {
  res.render('formulario_tema', { tema: null });
};

// crear tema
async function crearTema(req, res) {
  try {
    const { titulo, descripcion } = req.body;
    await temaModel.crearTema(titulo, descripcion);
    res.redirect('/temas'); // vista ejs: views/temas/lista.ejs
  } catch (error) {
    res.status(500).send('Error al crear el tema: ' + error.message);
  }
}

// editar tema
async function editarTema(req, res) {
  try {
    const { id } = req.params;
    const { titulo, descripcion } = req.body;
    await temaModel.actualizarTema(id, titulo, descripcion);
    res.redirect('/temas');
  } catch (error) {
    res.status(500).send('Error al editar el tema: ' + error.message);
  }
}

// eliminar tema
async function eliminarTema(req, res) {
  try {
    const { id } = req.params;
    await temaModel.borrarTema(id);
    res.redirect('/temas');
  } catch (error) {
    res.status(500).send('Error al eliminar el tema: ' + error.message);
  }
}

// votar tema
async function votarTema(req, res) {
  try {
    const { id } = req.params;
    await temaModel.votarTema(id);
    res.redirect('/temas');
  } catch (error) {
    res.status(500).send('Error al votar por el tema: ' + error.message);
  }
}

async function obtenerTemaPorId(req, res) {
  try {
    const { id } = req.params;
    const tema = await temaModel.obtenerTemaPorId(id);
    res.render('formulario_tema', { tema });
  } catch (error) {
    res.status(500).send('Error al obtener el tema: ' + error.message);
  }
}


module.exports = {
  listarTemas,
  mostrarFormulario,
  crearTema,
  editarTema,
  eliminarTema,
  votarTema, 
  obtenerTemaPorId
};
