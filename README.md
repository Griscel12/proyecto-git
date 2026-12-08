# Don Bigote - Sistema de ventas

Sistema de ventas para restaurante. Backend en Node.js (Express, MySQL, Socket.IO) y frontend en React + Vite.

## Requisitos
- Node.js 18 o superior
- MySQL 8 **encendido** (la base de datos y las tablas se crean solas)

## Cómo ejecutarlo (IntelliJ o cualquier terminal)

1. Clonar el repositorio y abrir la carpeta en IntelliJ.
2. Crear el archivo `.env` copiando `.env.local.example`:
   - Windows (terminal de IntelliJ): `copy .env.local.example .env`
   - Mac/Linux: `cp .env.local.example .env`
3. Abrir `.env` y poner la contraseña de MySQL en `DB_PASSWORD=` (si el usuario `root` no tiene contraseña, dejarlo vacío). Si el usuario no es `root`, cambiar también `DB_USER`.
4. En la terminal de IntelliJ (pestaña **Terminal**), dentro de la carpeta del proyecto:
   ```bash
   npm install
   npm start
   ```
5. Abrir http://localhost:3000

Al iniciar por primera vez, el sistema **crea la base de datos `sistema_restaurante` e importa las tablas y datos de prueba automáticamente** (archivo `init_db.js` + `database_hostinger_ready.sql`). Si la base ya existe, no la modifica.

## Usuarios de prueba
| Usuario | Contraseña | Rol |
|---|---|---|
| admin | admin123 | admin |
| mesero1 | 1234 | mesero |

## Si algo falla
| Mensaje | Qué hacer |
|---|---|
| `ECONNREFUSED` | MySQL está apagado. Encenderlo. |
| `ER_ACCESS_DENIED_ERROR` | La contraseña o el usuario del `.env` no coinciden con tu MySQL. |
| `EADDRINUSE` | El puerto 3000 está ocupado. Cambiar `PORT=3001` en el `.env` y abrir http://localhost:3001 |

## Frontend (solo si se quiere modificar la interfaz)
```bash
cd frontend
npm install
npm run dev
```
Se abre en http://localhost:5173. El backend sirve la carpeta `dist` ya compilada, así que para solo ver el sistema no hace falta este paso. Para regenerarla: `npm run build` dentro de `frontend` y copiar `frontend/dist` a `dist` en la raíz.
