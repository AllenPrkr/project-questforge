# Despliegue de QuestForge

## API en Render

Crear un Web Service conectado al repositorio con estos valores:

- Root Directory: `server`
- Build Command: `npm install && npm run build`
- Start Command: `npm start`

Variables de entorno:

```text
NODE_ENV=production
MONGODB_URI=<cadena-de-conexion-de-mongodb-atlas>
JWT_SECRET=<secreto-largo-y-aleatorio>
CLIENT_URL=<url-publica-de-vercel>
```

Render proporciona `PORT` automáticamente.

## Frontend en Vercel

Crear un proyecto desde el mismo repositorio con estos valores:

- Root Directory: `client`
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

Variable de entorno:

```text
VITE_API_URL=<url-publica-de-render>/api
```

Después de conocer las dos URLs públicas, deben añadirse también al README raíz.
