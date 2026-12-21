# QuestForge

Aplicación full stack para organizar campañas de Dungeons & Dragons.

## Objetivo

QuestForge permitirá crear campañas, administrar personajes, consultar contenido de D&D y guardar notas y favoritos por usuario.

## Tecnologías

- Frontend: React + TypeScript + Vite + React Router
- Backend: Node.js + Express
- Base de datos: MongoDB
- API externa: [D&D 5e API](https://docs.dnd5eapi.co/2024/introduction)

## Estructura

```text
client/  # aplicación React/TypeScript
  src/components/  # componentes reutilizables
  src/pages/       # pantallas y rutas
  src/utils/       # peticiones a APIs
  src/types.ts     # tipos compartidos
server/  # API Express y acceso a datos
```

## Instalación local

```bash
cd client
npm install
npm run dev
```

En otra terminal:

```bash
cd server
copy .env.example .env
npm install
npm run dev
```

El frontend estará disponible en `http://localhost:5173` y la API en `http://localhost:3000`.

## Endpoint de verificación

```text
GET /api/health
```

Respuesta esperada:

```json
{ "status": "ok", "app": "QuestForge" }
```

## API de contenido D&D

El backend expone un proxy seguro hacia la API externa, sin requerir una clave:

```text
GET /api/dnd/monsters
GET /api/dnd/spells
GET /api/dnd/classes
GET /api/dnd/races
GET /api/dnd/equipment
GET /api/dnd/{recurso}/{index}
```

## Aplicación desplegada

- Frontend: [QuestForge en Vercel](https://project-questforge.vercel.app)
- API: [QuestForge API en Render](https://project-questforge.onrender.com)
- Health check: [GET /api/health](https://project-questforge.onrender.com/api/health)
- Base de datos: MongoDB Atlas

## Estado del proyecto

Proyecto final de TripleTen — Etapa 1.1 en la rama `stage-frontend`. La interfaz cuenta con estructura TypeScript, componentes reutilizables, rutas, diseño responsive y estado de carga/error para el compendio.
