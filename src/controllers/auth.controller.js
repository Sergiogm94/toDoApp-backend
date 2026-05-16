const db = require('../config/db');

const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');


const register = async (req, res) => {

    const {nombre, email, password} = req.body;

    // Validación básica.
    if (!nombre || !email || !password) {
        return res.status(400).json({
            ok: false,
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    try {
        // Verificar si el email exite.
        const sqlCheck = `
        SELECT * FROM usuarios
        WHERE email = ?
        `;

        db.query(sqlCheck, [email], async (error, results) => {

            if(error) {
                return res.status(500).json({
                    ok: false,
                    mensaje: 'Error del servidor'
                });
            }

            if(results.length > 0) {
                return res.status(400).json({
                    ok: false,
                    mensaje: 'El email ya existe'
                });
            }

            // Hash de la contraseña.
            const hashedPassword = await bcrypt.hash(password, 10);

            // Insertar usuario.
            const sqlInsert = `
                INSERT INTO usuarios (nombre, email, password)
                VALUES (?, ?, ?)
                `;

            db.query(
                sqlInsert,
                [nombre, email, hashedPassword],
                (error, result) => {

                    if (error) {
                        return res.status(500).json({
                            ok: false,
                            mensaje: 'Error creando usuario'
                        });
                    }

                    // Crear JWT.
                    const token = jwt.sign(
                        {
                            id: result.insertId,
                            email
                        },
                        process.env.JWT_SECRET,
                        {
                            expiresIn: '7d'
                        }
                    );

                    res.status(201).json({
                        ok: true,
                        token
                    });
                }
            );
        });
    } catch (error) {
        res.status(500).json({
            ok:false,
            mensaje: 'Error interno'
        });
    }
};

const login = async (req, res) => {

    const {email, password} = req.body;

    // Validación básica.
    if(!email || !password) {
        return res.status(400).json({
            ok: false,
            mensaje: 'Email y contraseña obligatorios'
        });
    }

    try{

        const sql = `
            SELECT * FROM usuarios
            WHERE email = ?
            `;

        db.query(sql, [email], async (error, results) => {

            if (error) {
                return res.status(500).json({
                    ok: false,
                    mensaje: 'Error del servidor'
                });
            }

            // Usuario no existe.
            if (results.length === 0) {
                return res.status(400).json({
                    ok: false,
                    mensaje: 'Credenciales incorrectas'
                });
            }

            const usuario = results[0];

            // Comparar contraseña.
            const passwordCorrecta = await bcrypt.compare(
                password,
                usuario.password
            );

            if (!passwordCorrecta) {
                return res.status(400).json({
                    ok: false,
                    mensaje: 'Contraseña incorrecta'
                });
            }

            // Crear Token
            const token = jwt.sign(
                {
                    id: usuario.id,
                    email: usuario.email
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: '7d'
                }
            );
            
            res.json({
                ok: true,
                token
            });
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            mensaje: 'Error interno'
        });
    }
};

module.exports = {
    register,
    login
};