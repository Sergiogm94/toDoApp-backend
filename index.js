// Se importa express.
const express = require("express");

// Se ejecuta exprees en la constante app que es nuestro servidor.
const app = express();

// El puerto en el que correra el servidor.
const PORT = 3000;

// Middleware para entender JSON, hace que cuando llegue un Json lo convierte en objeto de javascript automáticamente.
app.use(express.json());

// Base de datos falsa en memoria.
let tareas = [
    {
        id: 1,
        texto: 'Aprender Express',
        completada: false
    },
    {
        id: 2,
        texto: 'Aprender react',
        completada: true
    }
];

// Se define una ruta GET.
// "/" es la raíz ("http:localhost:3000").
// req -> request (lo que envía el cliente).
// res -> response (lo que devuelves).
app.get("/", (req, res) => {
    res.send("Mi primer servidor con express");
});

// Ruta GET -> obtener tareas todas las tareas.
app.get('/tareas', (req, res) => {
    const completada = req.query.completada;

    if (completadas === 'true') {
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
});

// Metodo GET para una sola tarea por ID.
app.get('/tareas/:id', (req, res) => {
    const id = Number(req.params.id);

    const tarea = tareas.find(t => t.id === id);

    if(!tarea) {
        return res.status(404).json({
            ok: false,
            mensaje: 'Tarea no encontrada'
        })
    }

    res.json({
        ok: true,
        data: tarea
    });
});

// Ruta POST -> crear tareas.
app.post('/tareas', (req, res) => {
    if(!req.body.texto) {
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
});

// Metodo PUT -> para actualizar las tareas.
app.put('/tareas/:id', (req, res) => {
    const id = Number(req.params.id);

    const tarea = tareas.find(t => t.id === id);

    if(!tarea) {
        return res.status(404).json({
            ok: false,
            texto: 'Tarea no encontrada'
        });
    }
    // ?? se usa para usar el req.body.texto si existe, si no existe se usa el valor anterior.
    tarea.texto = req.body.texto ?? tarea.texto;
    tarea.completada = req.body.completada ?? tarea.completada;

    res.json({
        ok: true,
        data: tareas
    });
});

//Metodo DELETE -> para eliminar tareas.
app.delete('/tareas/:id', (req, res) => {
    const id = Number(req.params.id);

    const tareaExiste = tareas.some(t => t.id === id);

    if(!tareaExiste) {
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
});

// Arranca el servidor y manda un mensaje por consola.
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});