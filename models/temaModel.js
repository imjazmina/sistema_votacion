//Faltan los enlaces de los temas crearTema y actualizar tema
const db = require("../database/db"); //importa la conexion de la bd

// Crear tema
async function crearTema(titulo, descripcion) {
    return new Promise((resolve, rejected) => {//porque crea una promesa??
        const query = 'INSERT INTO temas (titulo, descripcion) VALUES (?,?)';
        db.run(query, [titulo, descripcion], function(err){//que onda con tanto parametro
            if (err) rejected(err);
            else resolve({ id: this.lastID, titulo, descripcion});
        });
    });
}

// Obtener todos los temas 
async function obtenerTemas() {
    return new Promise((resolve, rejected) =>{
        const query = 'SELECT * FROM temas';
        db.all(query, [], (err, rows)=>{//de donde salio el rows? porque es un arrow function y en el modelo de arriba no
        if (err) rejected(err);
        else resolve({rows});
    });
    });
}

//Obtener tema por id
async function obtenerTemaPorId(id) {
    return new Promise((resolve, rejected)=>{
        const query = 'SELECT * FROM temas WHERE id = ?';
        db.get(query, [id], (err, rows) => {
            if (err) rejected(err);
            else resolve({rows});
        }); 
    });   
}

//Actualizar un tema
async function actualizaTema(id, titulo, descripcion) {
    return new Promise((resolve, rejected) => {
        const query = 'UPDATE temas SET titulo = ?, descripcion = ? WHERE ID = ?';
        db.run(query, [id, titulo, descripcion], (err, rows) =>{
            if (err) rejected(err);
            else resolve({rows});
        });
    });
}

async function borrarTema(id) {
    return new Promise((resolve, rejected) => {
        const query = 'DELETE * FROM temas WHERE id = ?';
        db.run(query, [id], function(err) {
            if (err) rejected(err);
            else resolve({message: "Tema eliminado correctamente"});
        });
    });
}

module.exports = {
    crearTema,
    obtenerTemas,
    obtenerTemaPorId , 
    actualizaTema, 
    borrarTema  
}