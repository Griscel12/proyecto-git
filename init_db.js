// ============================================================
// init_db.js
// Prepara la base de datos automáticamente la primera vez:
//   1) Crea la base de datos si no existe.
//   2) Importa database_hostinger_ready.sql si la base está vacía.
// Si la base ya tiene datos, NO toca nada.
// Se ejecuta solo al iniciar server.js (también se puede correr: node init_db.js)
// ============================================================
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

const DB_NAME = process.env.DB_NAME || 'sistema_restaurante';
const SQL_FILE = path.join(__dirname, 'database_hostinger_ready.sql');

async function main() {
    if (!/^[A-Za-z0-9_$-]+$/.test(DB_NAME)) {
        throw new Error(`Nombre de base de datos no válido: ${DB_NAME}`);
    }

    let conn;
    try {
        conn = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '1234',
            port: Number(process.env.DB_PORT || 3306),
            multipleStatements: true
        });
    } catch (err) {
        console.error('❌ No se pudo conectar a MySQL (' + (err.code || err.message) + ').');
        console.error('   Revisa que MySQL esté encendido y que DB_USER / DB_PASSWORD del archivo .env sean correctos.');
        process.exit(1);
    }

    try {
        // 1) Crear la base de datos si no existe (en hosting puede no haber permiso: se ignora)
        try {
            await conn.query(
                `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci`
            );
        } catch (e) {
            console.warn('ℹ️  No se pudo crear la base (puede que ya exista): ' + e.message);
        }
        await conn.query(`USE \`${DB_NAME}\``);

        // 2) Si ya existen las tablas, no hacer nada
        const [rows] = await conn.query(
            `SELECT COUNT(*) AS n FROM information_schema.tables
             WHERE table_schema = ? AND table_name = 'usuarios'`,
            [DB_NAME]
        );
        if (rows[0].n > 0) {
            console.log(`✅ Base de datos "${DB_NAME}" ya inicializada.`);
            return;
        }

        // 3) Importar las tablas y datos
        if (!fs.existsSync(SQL_FILE)) {
            throw new Error('No se encontró database_hostinger_ready.sql');
        }
        console.log(`📦 Base "${DB_NAME}" vacía. Importando database_hostinger_ready.sql ...`);
        await conn.query(fs.readFileSync(SQL_FILE, 'utf8'));
        console.log('✅ Base de datos creada e importada correctamente.');
    } catch (err) {
        console.error('❌ Error preparando la base de datos:', err.message);
        process.exit(1);
    } finally {
        await conn.end();
    }
}

main();
