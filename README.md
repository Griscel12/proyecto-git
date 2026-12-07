# Don Bigote - Sistema de ventas

Sistema de ventas para restaurante. Backend en Node.js (Express, MySQL, Socket.IO) y frontend en React + Vite.

## Requisitos
- Node.js 18 o superior
- MySQL

## Base de datos
1. Crear la base de datos `sistema_restaurante`.
2. Importar el archivo `database_hostinger_ready.sql`.

## Backend
```bash
npm install
```
Copiar `.env.example` a `.env` y completar los datos de conexión a MySQL.
```bash
npm start
```
Se ejecuta en el puerto 3000.

## Frontend
```bash
cd frontend
npm install
npm run dev
```
Se ejecuta en http://localhost:5173

Para generar la versión de producción: `npm run build` crea `frontend/dist`. El backend sirve la carpeta `dist` de la raíz, así que hay que copiar `frontend/dist` a `dist` en la raíz del proyecto.

## Usuarios de prueba
Incluidos en `database_hostinger_ready.sql`. Ejemplo: `admin` / `admin123`.
