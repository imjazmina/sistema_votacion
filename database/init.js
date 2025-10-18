// database/init.js
const db = require('./db');

// Crear tablas si no existen
db.serialize(() => {
  // Tabla de temas
  db.run(`
    CREATE TABLE IF NOT EXISTS temas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      descripcion TEXT,
      votos INTEGER DEFAULT 0
    )
  `);

  // Tabla de enlaces
  db.run(`
    CREATE TABLE IF NOT EXISTS enlaces (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tema_id INTEGER NOT NULL,
      url TEXT NOT NULL,
      descripcion TEXT,
      votos INTEGER DEFAULT 0,
      FOREIGN KEY (tema_id) REFERENCES temas(id) ON DELETE CASCADE
    )
  `);
});

console.log('Tablas "temas" y "enlaces" creadas o ya existentes en la base de datos.');
