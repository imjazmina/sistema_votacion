const db = require("../database/db");

// Crear tema
async function crearTema(titulo, descripcion) {
  return new Promise((resolve, reject) => {
    const query = 'INSERT INTO temas (titulo, descripcion) VALUES (?, ?)';
    db.run(query, [titulo, descripcion], function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, titulo, descripcion, votos: 0 });
    });
  });
}

// Obtener todos los temas
async function obtenerTemas() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM temas', [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// Obtener tema por ID
async function obtenerTemaPorId(id) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM temas WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

// Actualizar tema
async function actualizarTema(id, titulo, descripcion, enlaces = []) {
  return new Promise((resolve, reject) => {
    const query = 'UPDATE temas SET titulo = ?, descripcion = ? WHERE id = ?';
    db.run(query, [titulo, descripcion, id], async function (err) {
      if (err) return reject(err);

      // Si hay enlaces nuevos o actualizados
      for (const enlace of enlaces) {
        if (enlace.id) {
          // Enlace existente -> actualizar
          await actualizarEnlace(enlace.id, enlace.titulo, enlace.url);
        } else {
          // Nuevo enlace -> crear
          await crearEnlace(id, enlace.titulo, enlace.url);
        }
      }

      resolve({ message: "Tema actualizado correctamente" });
    });
  });
}

// Incrementar votos
async function votarTema(id) {
  return new Promise((resolve, reject) => {
    const query = 'UPDATE temas SET votos = votos + 1 WHERE id = ?';
    db.run(query, [id], function (err) {
      if (err) reject(err);
      else resolve({ message: "Voto registrado" });
    });
  });
}

// Eliminar tema
async function borrarTema(id) {
  return new Promise((resolve, reject) => {
    const query = 'DELETE FROM temas WHERE id = ?';
    db.run(query, [id], function (err) {
      if (err) reject(err);
      else resolve({ message: "Tema eliminado correctamente" });
    });
  });
}

module.exports = {
  crearTema,
  obtenerTemas,
  obtenerTemaPorId,
  actualizarTema,
  votarTema,
  borrarTema
};
