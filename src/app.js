// Se importa express.
const express = require('express');

// Se importa cors.
const cors = require('cors');

// Importa las rutas.
const tareasRoutes = require('./routes/tareas.routes');
const authRoutes = require('./routes/auth.routes');

// Se ejecuta exprees en la constante app que es nuestro servidor.
const app = express();

// Permite peticiones desde otros origenes, como por ejemplo react.
app.use(cors({
    origin: 'http://localhost:5173'
}));

// Middleware para entender JSON, hace que cuando llegue un Json lo convierte en objeto de javascript automáticamente.
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API funcionando 🚀');
});

// Esto hace que todas las rutas empiecen por /tareas
app.use('/tareas', tareasRoutes);
app.use('/auth', authRoutes);

// Exporta la app para usarla en server.js
module.exports = app;