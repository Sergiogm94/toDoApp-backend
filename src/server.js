// Se utiliza para cargas las variables del archivo .env
require('dotenv').config();

// Importamos la configuración de express.
const app = require('./app');

// El puerto en el que correra el servidor.
// Node guarda las variables de entorno en process.env
// || 3000 -> esto le dice a node que si no hay puerto use el 3000
const PORT = process.env.PORT || 3000;

// Arranca el servidor y manda un mensaje por consola.
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});