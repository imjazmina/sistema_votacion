const db = require('../database/db');

// Obtener todos los temas con cantidad de enlaces asociados
function obtenerTodosLosTemas() {
  return new Promise((resolve, reject) => {
    const query = `
      SELECT t.*, COUNT(e.id) AS cantidad_enlaces
      FROM temas t
      LEFT JOIN enlaces e ON t.id = e.tema_id
      GROUP BY t.id
      ORDER BY t.votos DESC
    `;
    db.all(query, [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// Obtener un tema por ID con sus enlaces
function obtenerTemaPorId(id) {
  return new Promise((resolve, reject) => {
    const temaQuery = `SELECT * FROM temas WHERE id = ?`;
    db.get(temaQuery, [id], (err, tema) => {
      if (err) reject(err);
      else if (!tema) resolve(null);
      else {
        const enlacesQuery = `SELECT * FROM enlaces WHERE tema_id = ?`;
        db.all(enlacesQuery, [id], (err, enlaces) => {
          if (err) reject(err);
          else resolve({ ...tema, enlaces });
        });
      }
    });
  });
}

// Crear un nuevo tema
function crearTema(titulo, descripcion) {
  return new Promise((resolve, reject) => {
    const query = `INSERT INTO temas (titulo, descripcion) VALUES (?, ?)`;
    db.run(query, [titulo, descripcion], function (err) {
      if (err) reject(err);
      else resolve(this.lastID);
    });
  });
}

// Editar un tema
function editarTema(id, titulo, descripcion) {
  return new Promise((resolve, reject) => {
    const query = `UPDATE temas SET titulo = ?, descripcion = ? WHERE id = ?`;
    db.run(query, [titulo, descripcion, id], function (err) {
      if (err) reject(err);
      else resolve();
    });
  });
}

// Eliminar un tema
function eliminarTema(id) {
  return new Promise((resolve, reject) => {
    const query = `DELETE FROM temas WHERE id = ?`;
    db.run(query, [id], function (err) {
      if (err) reject(err);
      else resolve();
    });
  });
}

// votar tema
function votarTema(id) {
  return new Promise((resolve, reject) => {
    const query = `UPDATE temas SET votos = votos + 1 WHERE id = ?`;
    db.run(query, [id], function (err) {
      if (err) reject(err);
      else resolve();
    });
  });
}

module.exports = {
  obtenerTodosLosTemas,
  obtenerTemaPorId,
  crearTema,
  editarTema,
  eliminarTema,
  votarTema // 👈 Agregado aquí
};