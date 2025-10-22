const db = require('../database/db');

// Crear un nuevo enlace asociado a un tema
async function crearEnlace(temaId, url, descripcion) {
  return new Promise((resolve, reject) => {
    const query = `INSERT INTO enlaces (tema_id, url, descripcion) VALUES (?, ?, ?)`;
    db.run(query, [temaId, url, descripcion], function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, tema_id: temaId, url, descripcion });
    });
  });
}

// Obtener todos los enlaces de un tema específico
async function obtenerEnlacesPorTema(temaId) {
  return new Promise((resolve, reject) => {
    const query = `SELECT * FROM enlaces WHERE tema_id = ? ORDER BY votos DESC`;
    db.all(query, [temaId], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// Actualizar un enlace
async function actualizarEnlace(id, url, descripcion) {
  return new Promise((resolve, reject) => {
    const query = `UPDATE enlaces SET url = ?, descripcion = ? WHERE id = ?`;
    db.run(query, [url, descripcion, id], function (err) {
      if (err) reject(err);
      else resolve({ id, url, descripcion });
    });
  });
}

// Eliminar un enlace
async function eliminarEnlace(id) {
  return new Promise((resolve, reject) => {
    const query = `DELETE FROM enlaces WHERE id = ?`;
    db.run(query, [id], function (err) {
      if (err) reject(err);
      else resolve({ message: 'Enlace eliminado correctamente' });
    });
  });
}

// Votar un enlace (incrementa en +1 el contador de votos)
async function votarEnlace(id) {
  return new Promise((resolve, reject) => {
    const query = `UPDATE enlaces SET votos = votos + 1 WHERE id = ?`;
    db.run(query, [id], function (err) {
      if (err) {
        console.error(' Error en votarEnlace:', err.message);
        reject(err);
      } else if (this.changes === 0) {
        reject(new Error('No se encontró el enlace con ese ID.'));
      } else {
        resolve({ message: 'Voto registrado correctamente', id });
      }
    });
  });
}

async function obtenerEnlacePorId(id) {
  return new Promise((resolve, reject) => {
    const query = `SELECT * FROM enlaces WHERE id = ?`;
    db.get(query, [id], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

module.exports = {
  crearEnlace,
  obtenerEnlacesPorTema,
  obtenerEnlacePorId,
  actualizarEnlace,
  eliminarEnlace,
  votarEnlace,
};
