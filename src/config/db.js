// Para usar las variables de entorno.
require('dotenv').config();

const mysql = require('mysql2');

// Crear conexión.
const conn = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Conectar.
conn.connect((error) => {
    if (error) {
        console.log('Error conectando a MYSQL:', error);
        return;
    }

    console.log('✅ MySQL conectado');
});

module.exports = conn;