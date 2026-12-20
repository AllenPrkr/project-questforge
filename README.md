# QuestForge

Aplicación full stack para organizar campañas de Dungeons & Dragons.

## Objetivo

QuestForge permitirá crear campañas, administrar personajes, consultar contenido de D&D y guardar notas y favoritos por usuario.

## Tecnologías

- Frontend: React + Vite
- Backend: Node.js + Express
- Base de datos: MongoDB
- API externa: [D&D 5e API](https://docs.dnd5eapi.co/2024/introduction)

## Estructura

```text
client/  # aplicación React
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

## Estado del proyecto

Proyecto final de TripleTen — Etapa 0 completada. La implementación se desarrollará por tareas pequeñas y se registrará en el tablero de GitHub Projects.
