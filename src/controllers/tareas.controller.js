// Base de datos falsa en memoria.
/* let tareas = [
  {
    id: 1,
    texto: 'Aprender Express',
    completada: false
  },
  {
    id: 2,
    texto: 'Aprender React',
    completada: true
  }
];*/

// Importamos la conexión a la base de datos.
const db = require('../config/db');

// Función para obtener todas las tareas.
/*const obtenerTareas = (req, res) => {
  const completada = req.query.completada;

  if (completada === 'true') {
    const tareasCompletadas = tareas.filter(
      tarea => tarea.completada === true
    );

    return res.json({
      ok: true,
      data: tareasCompletadas
    });
  }

  res.json({
    ok: true,
    data: tareas
  });
}; */
// Función para obtener las tareas de la base de datos.
const obtenerTareas = (req, res) => {
  const userId = req.usuario.id;

  const sql = 'SELECT * FROM tareas WHERE user_id = ?';


  db.query(sql, [userId], (error, results) => {
    if (error) {
      return res.status(500).json({
        ok: false,
        mensaje: 'Error obteniendo tareas'
      });
    }

    res.json({
      ok: true,
      data: results
    });
  });
}

// Función para obtener cada tarea por ID.
const obtenerTareaPorId = (req, res) => {
  const id = Number(req.params.id);

  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({
      ok: false,
      mensaje: 'Tarea no encontrada'
    });
  }

  res.json({
    ok: true,
    data: tarea
  });
};

// Función para crear una nueva tarea.
/*const crearTarea = (req, res) => {
  if (!req.body.texto) {
    return res.status(400).json({
      ok: false,
      mensaje: 'El texto es obligatorio'
    });
  }

  const nuevaTarea = {
    id: tareas.length + 1,
    texto: req.body.texto,
    completada: false
  };

  tareas.push(nuevaTarea);

  res.status(201).json({
    ok: true,
    data: nuevaTarea
  });
}; */

// Función para crear tareas en la base de datos.
const crearTarea = (req, res) => {
  const {texto} = req.body;
  const userId = req.usuario.id;

  if (!texto) {
    return res.status(400).json({
      ok: false,
      mensaje: 'El texto es obligatorio'
    });
  }
  // Se usa (?) y despues [texto] para evitar el sql injection.
  const sql = ` INSERT INTO tareas (texto, user_id) VALUES (?, ?)`;

  db.query(sql, [texto, userId], (error, result) => {
    if(error) {
      return res.status(500).json({
        ok: false,
        mensaje: 'Error creando tarea'
      });
    }
    res.status(201).json({
      ok: true,
      data: {
      id: result.insertId,
      texto,
      completada: false
      }
    });
  });
};

// Función para actualizar una tarea.
/* const actualizarTarea = (req, res) => {
  const id = Number(req.params.id);

  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({
      ok: false,
      mensaje: 'Tarea no encontrada'
    });
  }

  tarea.texto = req.body.texto ?? tarea.texto;
  tarea.completada = req.body.completada ?? tarea.completada;

  res.json({
    ok: true,
    data: tarea
  });
}; */

// Función para actualizar la tarea en la base de datos.
const actualizarTarea = (req, res) => {
  const id = Number(req.params.id);

  const {completada} = req.body;

  const sql = `
      UPDATE tareas
      SET completada = ?
      WHERE id = ?
      `;

    db.query(
      sql,
      [completada, id],
      (error, result) => {

        if(error) {
          return res.status(500).json({
            ok: false,
            mensaje: 'Error actualizando tarea'
          });
        }

        if (result.affectedRows === 0) {
          return res.status(404).json({
            ok: false,
            mensaje: 'Tarea no encontrada'
          });
        }

        res.json({
          ok:true,
          mensaje: 'Tarea actualizada'
        });
      }
    );
};

// Función para eliminar una tarea.
/*const eliminarTarea = (req, res) => {
  const id = Number(req.params.id);

  const tareaExiste = tareas.some(t => t.id === id);

  if (!tareaExiste) {
    return res.status(404).json({
      ok: false,
      mensaje: 'Tarea no encontrada'
    });
  }

  tareas = tareas.filter(t => t.id !== id);

  res.json({
    ok: true,
    mensaje: 'Tarea eliminada'
  });
}; */

// Función para eliminar tareas en la base de datos.
const eliminarTarea = (req, res) => {
  const id = Number(req.params.id);

  const sql = `
    DELETE FROM tareas
    WHERE id = ?
    `;

  db.query(sql, [id], (error, result) => {

    if (error) {
      return res.status(500).json({
        ok: false,
        mensjae: 'Error eliminando tarea'
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Tarea no encontrada'
      });
    }

    res.json({
      ok: true,
      mensaje: 'Tarea eliminada'
    });
  });
};

// Esto se usa para exportar las funciones que hemos creado.
module.exports = {
  obtenerTareas,
  obtenerTareaPorId,
  crearTarea,
  actualizarTarea,
  eliminarTarea
};