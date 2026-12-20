# QuestForge — Modelo de datos

El MVP utilizará MongoDB con Mongoose. Todos los documentos que pertenecen a un usuario deben filtrarse por `owner` en el backend.

## User

Representa a una persona registrada en QuestForge.

| Campo | Tipo | Reglas |
|---|---|---|
| `_id` | ObjectId | Identificador automático |
| `name` | String | Requerido, 2–40 caracteres |
| `email` | String | Requerido, único, normalizado |
| `password` | String | Requerido, almacenado cifrado |
| `createdAt` | Date | Automático |
| `updatedAt` | Date | Automático |

## Campaign

Representa una campaña creada por un usuario.

| Campo | Tipo | Reglas |
|---|---|---|
| `_id` | ObjectId | Identificador automático |
| `owner` | ObjectId → User | Requerido |
| `name` | String | Requerido, 2–80 caracteres |
| `description` | String | Opcional, máximo 1000 caracteres |
| `system` | String | Por defecto: `D&D 5e` |
| `createdAt` | Date | Automático |
| `updatedAt` | Date | Automático |

## Character

Representa un personaje asociado a una campaña.

| Campo | Tipo | Reglas |
|---|---|---|
| `_id` | ObjectId | Identificador automático |
| `owner` | ObjectId → User | Requerido |
| `campaign` | ObjectId → Campaign | Requerido |
| `name` | String | Requerido, 2–80 caracteres |
| `race` | String | Requerido |
| `className` | String | Requerido |
| `level` | Number | Entero entre 1 y 20 |
| `background` | String | Opcional |
| `notes` | String | Opcional |
| `createdAt` | Date | Automático |
| `updatedAt` | Date | Automático |

## Favorite

Guarda un recurso de la D&D 5e API que el usuario quiere consultar después.

| Campo | Tipo | Reglas |
|---|---|---|
| `_id` | ObjectId | Identificador automático |
| `owner` | ObjectId → User | Requerido |
| `resourceType` | String | `monster`, `spell`, `class`, `race` o `equipment` |
| `externalId` | String | Requerido |
| `name` | String | Requerido |
| `createdAt` | Date | Automático |

Debe existir un índice único compuesto por `owner`, `resourceType` y `externalId` para evitar favoritos duplicados.

## Note

Representa una nota privada de una campaña.

| Campo | Tipo | Reglas |
|---|---|---|
| `_id` | ObjectId | Identificador automático |
| `owner` | ObjectId → User | Requerido |
| `campaign` | ObjectId → Campaign | Requerido |
| `title` | String | Requerido, 2–120 caracteres |
| `content` | String | Requerido |
| `createdAt` | Date | Automático |
| `updatedAt` | Date | Automático |

## Relaciones

```text
User 1 ─── N Campaign
User 1 ─── N Character
User 1 ─── N Favorite
User 1 ─── N Note
Campaign 1 ─── N Character
Campaign 1 ─── N Note
```

## Reglas de seguridad

- Nunca devolver `password` en las respuestas de la API.
- Comprobar que `owner` coincida con el usuario autenticado antes de leer, editar o eliminar datos.
- Comprobar que una campaña pertenezca al usuario antes de crear personajes o notas dentro de ella.
- Validar todos los identificadores y campos recibidos por la API.

