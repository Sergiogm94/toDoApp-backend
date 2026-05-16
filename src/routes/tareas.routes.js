// Se importa express.
const express = require('express');

// Se importa el middleware
const authMiddleware = require('../middlewares/auth.middleware');

// Router es un mini sistema de rutas modular.
const router = express.Router();

// Se importan las diferentes funciones creadas en el controlador.
const {
  obtenerTareas,
  obtenerTareaPorId,
  crearTarea,
  actualizarTarea,
  eliminarTarea
} = require('../controllers/tareas.controller');

// Ahora se crean las diferentes rutas usando router, los métodos y las funciones creadas en el controlador.
router.get('/', authMiddleware, obtenerTareas);

router.get('/:id', authMiddleware, obtenerTareaPorId);

router.post('/', authMiddleware, crearTarea);

router.put('/:id', authMiddleware, actualizarTarea);

router.delete('/:id',authMiddleware, eliminarTarea);

module.exports = router;