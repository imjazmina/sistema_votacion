const db = require('./db');

//nuevo enlace al tema
async function crearEnlace(temaId, titulo, url) {
  return new Promise((resolve, reject) => {
    const query = `INSERT INTO enlaces (tema_id, titulo, url) VALUES (?, ?, ?)`;
    db.run(query, [temaId, titulo, url], function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, tema_id: temaId, titulo, url });
    });
  });
}

//Obtener enlaces de un tema
async function obtenerEnlacesPorTema(temaId) {
  return new Promise((resolve, reject) => {
    const query = `SELECT * FROM enlaces WHERE tema_id = ?`;
    db.all(query, [temaId], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

//Actualizar un enlace
async function actualizarEnlace(id, titulo, url) {
  return new Promise((resolve, reject) => {
    const query = `UPDATE enlaces SET titulo = ?, url = ? WHERE id = ?`;
    db.run(query, [titulo, url, id], function (err) {
      if (err) reject(err);
      else resolve({ id, titulo, url });
    });
  });
}

//Eliminar un enlace
async function eliminarEnlace(id) {
  return new Promise((resolve, reject) => {
    const query = `DELETE FROM enlaces WHERE id = ?`;
    db.run(query, [id], function (err) {
      if (err) reject(err);
      else resolve({ message: "Enlace eliminado correctamente" });
    });
  });
}

module.exports = {
  crearEnlace,
  obtenerEnlacesPorTema,
  actualizarEnlace,
  eliminarEnlace
};
