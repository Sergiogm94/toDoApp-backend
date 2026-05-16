const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {  // Faltaba next para que funcione bien.

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            ok: false,
            mensaje: 'Token requerido'
        });
    }

    const token = authHeader.split(' ')[1];

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.usuario = decoded;

        next(); // ✔ ahora sí existe

    } catch (error) {

        return res.status(401).json({
            ok: false,
            mensaje: 'Token invalido'
        });
    }
};

module.exports = authMiddleware;