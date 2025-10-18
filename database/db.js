const sqlite3 = require('sqlite3').verbose(); // 'verbose' ayuda a mostrar errores detallados
const path = require('path');

const dbPath = path.join(__dirname, 'votacion.db');

// crear la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Error al conectar con SQLite:', err.message);
  } else {
    console.log('✅ Conectado a la base de datos SQLite.');
  }
});

// Exportamos la conexión para poder usarla en otros archivos
module.exports = db;
