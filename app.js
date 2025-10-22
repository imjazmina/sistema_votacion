// dependencias
var createError = require('http-errors'); // Maneja errores HTTP como 404, 500, etc.
var express = require('express');         // Importa el framework Express
var path = require('path');               // Maneja rutas de archivos y carpetas
var cookieParser = require('cookie-parser'); // Permite leer las cookies
var logger = require('morgan');           // Muestra en consola las peticiones HTTP

const methodOverride = require('method-override');

// rutas del proyecto
var temasRouter = require('./routes/temasRoutes'); // Importa ruta temas
var enlaceRouter = require('./routes/enlacesRoutes'); // Importa ruta enlaces

// Crea la aplicación Express
var app = express();

// Configuración del motor de vistas
app.set('views', path.join(__dirname, 'views')); // Indica la carpeta donde están las vistas
app.set('view engine', 'ejs');                   // Usa EJS como motor de plantillas

// Middlewares (se ejecutan en cada petición)
app.use(methodOverride('_method'));               // permite “simular” métodos como PUT o DELETE
app.use(logger('dev'));                          // Muestra las peticiones en consola
app.use(express.json());                         // Permite recibir datos en formato JSON
app.use(express.urlencoded({ extended: false })); // Permite recibir datos de formularios
app.use(cookieParser());                         // Permite acceder a las cookies
app.use(express.static(path.join(__dirname, 'public'))); // Sirve archivos estáticos (CSS, JS, imágenes)

// Define las rutas principales
app.use('/temas', temasRouter);                       // Activa rutas que comienzan con "/temas"
app.use('/enlaces', enlaceRouter);                  // Activa rutas que comienzan con "/users"

app.get('/', (req, res) => res.redirect('/temas'));

// Captura errores 404 (cuando no se encuentra la ruta)
app.use(function(req, res, next) {
  next(createError(404)); // Crea un error 404 y lo pasa al manejador
});

// Manejador de errores generales
app.use(function(err, req, res, next) {
  // Guarda el mensaje de error
  res.locals.message = err.message;
  // Muestra detalles solo en entorno de desarrollo
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // Muestra la página de error
  res.status(err.status || 500); // Código de estado 404 o 500
  res.render('error'); // Renderiza la vista "error.ejs"
});

// Exporta la app para poder usarla en otros archivos (por ejemplo, en bin/www)
module.exports = app;
