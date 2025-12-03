API PRODUCTS – BACKEND NODE.JS (FIRESTORE + JWT)

Este proyecto es el backend del TP final. Es una API REST para manejar productos con autenticación JWT y Firestore como base de datos. Está armado en Node.js con Express y arquitectura por capas.

CONFIGURACIÓN INICIAL

El proyecto se inicializó usando "npm init -y".
En package.json se activaron los ESModules agregando: "type": "module".
Se configuró el script de inicio con: "start": "node index.js".

Para ejecutar el servidor se usa: npm run start

INSTALACIÓN

Clonar el repositorio.
Ejecutar: npm install
Asegurarse de tener un archivo .env en la raíz del proyecto.

VARIABLES DE ENTORNO

El archivo .env debe contener:

PORT=3000
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=

AUTH_EMAIL=admin@empresa.com

AUTH_PASSWORD=123456

JWT_SECRET=un-secreto-bien-largo-y-seguro

Estas mismas variables deben cargarse en Vercel dentro de "Environment Variables".

ESTRUCTURA DEL PROYECTO

src/config/firebase.js
src/config/jwt.config.js
src/controllers/auth.controllers.js
src/controllers/products.controllers.js
src/middleware/auth.middleware.js
src/models/products.models.js
src/routes/auth.routes.js
src/routes/products.routes.js
src/services/auth.service.js
src/services/products.services.js
index.js

CONEXIÓN A FIRESTORE

La conexión a Firestore está implementada en src/config/firebase.js usando las variables del .env. La base de datos utiliza la colección "products".

ENDPOINTS PRINCIPALES

POST /api/login
Recibe email y password definidos en el .env. Devuelve un token JWT.

GET /api/products
Devuelve todos los productos. Requiere token.

GET /api/products/:id
Devuelve un producto por ID. Requiere token.

POST /api/products
Crea un producto. Requiere token.

PUT /api/products/:id
Actualiza un producto. Requiere token.

DELETE /api/products/:id
Elimina un producto. Requiere token.

El token se envía en el header Authorization con el formato: Bearer TOKEN

EJECUCIÓN EN LOCAL

Crear el archivo .env

Ejecutar "npm install"

Ejecutar "npm run start"
La API se levanta en http://localhost:3000

DESPLIEGUE EN VERCEL

Subir el proyecto a GitHub

En Vercel, seleccionar "New Project" y elegir el repositorio

Framework: Other / Node.js

Cargar todas las variables del archivo .env

Build Command: npm install

Start Command: npm start

Deploy

La API quedará disponible en una URL como:
https://proyecto.vercel.app/api/products

NOTAS FINALES

– La autenticación usa un email y contraseña definidos en .env
– Firestore guarda los productos en la colección "products"
– El proyecto funciona igual en local y en Vercel
– Solo requiere Node.js, npm y las variables de entorno correctas