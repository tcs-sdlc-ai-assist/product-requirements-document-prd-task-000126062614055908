# API Contract — Task & List Management SPA

> **Single source of truth for the Frontend ↔ Backend seam.**
> Both tiers MUST read this file before generating any code.

---

## 1. Base URL & Conventions

| Concern | Value |
|---|---|
| Route prefix | `/api` (no version segment for this app) |
| Trailing slashes | **None** — every path ends without `/` |
| Auth header | `Authorization: Bearer <token>` |
| Token storage (FE) | `sessionStorage` key **`authToken`** |
| FE env var for API base | `VITE_API_URL` — leave **empty** in dev (Vite proxy forwards `/api` to the backend); set to the production origin when deployed behind an ALB |
| BE env vars | `PORT` (default `3001`), `JWT_SECRET`, `NODE_ENV`, `CORS_ORIGIN` |
| Content-Type | `application/json` for all request and response bodies |
| List/collection shape | **Bare array** `Task[]` / `List[]` — no wrapper object, no pagination headers (dataset is user-scoped and small) |

---

## 2. Endpoints

### 2.1 Authentication

#### `POST /api/auth/register`

Register a new user account.

- **Auth:** None
- **Request body:**
  ```json
  {
    "email": "user@example.com",
    "password": "StrongPassword123!"
  }
  ```
- **Response `201 Created`:**
  ```json
  {
    "message": "Registration successful"
  }
  ```
- **Errors:**
  - `400` — Validation failure (missing/invalid fields)
  - `409` — Email already registered

---

#### `POST /api/auth/login`

Authenticate and receive a signed JWT.

- **Auth:** None
- **Request body:**
  ```json
  {
    "email": "user@example.com",
    "password": "StrongPassword123!"
  }
  ```
- **Response `200 OK`:**
  ```json
  {
    "token": "<JWT_TOKEN>",
    "user": {
      "id": 1,
      "email": "user@example.com"
    }
  }
  ```
- **Errors:**
  - `401` — Invalid email or password

---

### 2.2 Health

#### `GET /api/health`

Liveness probe — no auth, no DB access.

- **Auth:** None
- **Response `200 OK`:**
  ```json
  {
    "status": "ok"
  }
  ```

---

### 2.3 Tasks

> All task endpoints require a valid JWT (`Authorization: Bearer <token>`).
> Every query is scoped to the authenticated user's `userId`.

#### `GET /api/tasks`

List / filter / search the authenticated user's tasks.

- **Query parameters (all optional):**
  | Param | Type | Description |
  |---|---|---|
  | `completed` | `boolean` | Filter by completion status (`true` / `false`) |
  | `search` | `string` | Case-insensitive substring match on `title` and `notes` |
  | `sort` | `string` | `field:asc\|desc` — sortable fields: `createdAt`, `dueDate`, `priority`, `title` |

- **Response `200 OK`:** `Task[]` (bare array)

---

#### `POST /api/tasks`

Create a new task.

- **Request body:**
  ```json
  {
    "title": "Buy groceries",
    "notes": "Milk, eggs, bread",
    "dueDate": "2024-06-30T12:00:00.000Z",
    "priority": "medium",
    "listId": "c1b2e3f4-5678-9abc-def0-1234567890ab",
    "completed": false
  }
  ```
  | Field | Type | Required | Constraints |
  |---|---|---|---|
  | `title` | `string` | **Yes** | Max 255 characters |
  | `notes` | `string` | No | Max 1024 characters |
  | `dueDate` | `string` | No | ISO 8601 date-time |
  | `priority` | `string` | No | `"low"` \| `"medium"` \| `"high"` |
  | `listId` | `string` | No | UUID of an existing list owned by the user |
  | `completed` | `boolean` | No | Defaults to `false` |

- **Response `201 Created`:** `Task`
- **Errors:**
  - `400` — Validation failure

---

#### `GET /api/tasks/:id`

Get a single task by ID.

- **Response `200 OK`:** `Task`
- **Errors:**
  - `404` — Task not found or not owned by user

---

#### `PUT /api/tasks/:id`

Update a task (partial update accepted).

- **Request body:** Any subset of the `POST /api/tasks` fields.
- **Response `200 OK`:** `Task` (full updated object)
- **Errors:**
  - `400` — Validation failure
  - `404` — Task not found or not owned by user

---

#### `PATCH /api/tasks/:id/toggle`

Toggle the `completed` status of a task.

- **Request body:** None
- **Response `200 OK`:** `Task` (full updated object)
- **Errors:**
  - `404` — Task not found or not owned by user

---

#### `DELETE /api/tasks/:id`

Delete a task.

- **Response `204 No Content`**
- **Errors:**
  - `404` — Task not found or not owned by user

---

### 2.4 Lists

> All list endpoints require a valid JWT (`Authorization: Bearer <token>`).
> Every query is scoped to the authenticated user's `userId`.

#### `GET /api/lists`

List all lists for the authenticated user.

- **Response `200 OK`:** `List[]` (bare array)

---

#### `POST /api/lists`

Create a new list.

- **Request body:**
  ```json
  {
    "title": "Shopping"
  }
  ```
  | Field | Type | Required | Constraints |
  |---|---|---|---|
  | `title` | `string` | **Yes** | Max 255 characters |

- **Response `201 Created`:** `List`
- **Errors:**
  - `400` — Validation failure
  - `409` — Duplicate list title for this user

---

#### `GET /api/lists/:id`

Get a single list by ID.

- **Response `200 OK`:** `List`
- **Errors:**
  - `404` — List not found or not owned by user

---

#### `PUT /api/lists/:id`

Update a list.

- **Request body:**
  ```json
  {
    "title": "Groceries"
  }
  ```
- **Response `200 OK`:** `List` (full updated object)
- **Errors:**
  - `400` — Validation failure
  - `404` — List not found or not owned by user

---

#### `DELETE /api/lists/:id`

Delete a list. Tasks in the list can optionally be reassigned.

- **Query parameters:**
  | Param | Type | Description |
  |---|---|---|
  | `reassignTo` | `string` (UUID) | If provided, reassign tasks to this list; otherwise tasks become unassigned (`listId = null`) |

- **Response `204 No Content`**
- **Errors:**
  - `404` — List not found or not owned by user

---

## 3. Data Models

### Task

```json
{
  "id": "a1b2c3d4-5678-9abc-def0-1234567890ab",
  "title": "Buy groceries",
  "notes": "Milk, eggs, bread",
  "dueDate": "2024-06-30T12:00:00.000Z",
  "priority": "medium",
  "completed": false,
  "listId": "c1b2e3f4-5678-9abc-def0-1234567890ab",
  "userId": 1,
  "createdAt": "2024-06-01T10:00:00.000Z",
  "updatedAt": "2024-06-01T10:00:00.000Z"
}
```

| Field | Type | Nullable | Notes |
|---|---|---|---|
| `id` | `string` (UUID) | No | Server-generated UUIDv4 |
| `title` | `string` | No | Max 255 chars |
| `notes` | `string \| null` | Yes | Max 1024 chars |
| `dueDate` | `string \| null` | Yes | ISO 8601 date-time |
| `priority` | `"low" \| "medium" \| "high" \| null` | Yes | Enum string |
| `completed` | `boolean` | No | Defaults to `false` |
| `listId` | `string \| null` | Yes | UUID FK → List |
| `userId` | `number` | No | FK → User (auto-set from JWT) |
| `createdAt` | `string` | No | ISO 8601 date-time |
| `updatedAt` | `string` | No | ISO 8601 date-time |

### List

```json
{
  "id": "c1b2e3f4-5678-9abc-def0-1234567890ab",
  "title": "Shopping",
  "userId": 1,
  "createdAt": "2024-06-01T10:00:00.000Z",
  "updatedAt": "2024-06-01T10:00:00.000Z"
}
```

| Field | Type | Nullable | Notes |
|---|---|---|---|
| `id` | `string` (UUID) | No | Server-generated UUIDv4 |
| `title` | `string` | No | Max 255 chars; unique per user |
| `userId` | `number` | No | FK → User (auto-set from JWT) |
| `createdAt` | `string` | No | ISO 8601 date-time |
| `updatedAt` | `string` | No | ISO 8601 date-time |

### User (returned in login response only)

```json
{
  "id": 1,
  "email": "user@example.com"
}
```

| Field | Type | Nullable | Notes |
|---|---|---|---|
| `id` | `number` | No | Auto-increment integer PK |
| `email` | `string` | No | Unique, max 255 chars |

---

## 4. Error Format

All error responses use a consistent JSON shape:

```json
{
  "error": "Human-readable error message",
  "details": {
    "fieldName": "Field-specific validation message"
  }
}
```

- `error` — always present; a summary string.
- `details` — optional; a map of field names to validation messages (present on `400` validation errors).

### Standard HTTP Status Codes

| Code | Meaning |
|---|---|
| `200` | Success |
| `201` | Created |
| `204` | No Content (successful delete) |
| `400` | Validation error / bad request |
| `401` | Unauthorized (missing/invalid/expired JWT, or bad credentials on login) |
| `404` | Resource not found or not owned by user |
| `409` | Conflict (duplicate email on register, duplicate list title) |
| `500` | Internal server error |

---

## 5. Validation Rules

| Field | Rules |
|---|---|
| `email` | Required, valid email format, max 255 characters |
| `password` | Required, min 8 characters, max 72 characters |
| Task `title` | Required, non-empty, max 255 characters |
| Task `notes` | Optional, max 1024 characters |
| Task `dueDate` | Optional, must be valid ISO 8601 date-time string |
| Task `priority` | Optional, must be one of `"low"`, `"medium"`, `"high"` |
| List `title` | Required, non-empty, max 255 characters |
| `listId` | Optional, must be a valid UUID referencing an existing list owned by the user |

---

## 6. Authentication Contract

| Concern | Value |
|---|---|
| Algorithm | HS256 |
| Secret | Read from `JWT_SECRET` env var (non-empty, same value signs and verifies) |
| Expiry | Configurable via `JWT_EXPIRES_IN` (default `1h`) |
| Transport | `Authorization: Bearer <token>` header |
| Token storage (FE) | `sessionStorage.getItem('authToken')` / `sessionStorage.setItem('authToken', token)` |
| Public endpoints (no auth) | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/health` |
| All other endpoints | Require valid JWT; return `401` if missing/invalid/expired |

### JWT Payload

```json
{
  "id": 1,
  "email": "user@example.com",
  "iat": 1717200000,
  "exp": 1717203600
}
```

---

## 7. Demo Credentials

For local development and testing, the backend seeds a demo user:

| Field | Value |
|---|---|
| Email | `demo@example.com` |
| Password | `Password123!` |

---

## 8. Environment Variables

### Backend (`code/backend/.env.example`)

```env
PORT=3001
NODE_ENV=development
JWT_SECRET=your-jwt-secret-here-change-in-production
JWT_EXPIRES_IN=1h
CORS_ORIGIN=http://localhost:5173
DB_PATH=./database.sqlite
```

### Frontend (`code/frontend/.env.example`)

```env
VITE_API_URL=
```

> In development the Vite dev server proxies `/api` requests to `http://localhost:3001`, so `VITE_API_URL` is left empty (relative paths work).
> In production behind an ALB, `/api*` routes to the backend container automatically — `VITE_API_URL` remains empty or is set to the production origin.

---

## 9. CORS

- Backend reads allowed origins from `CORS_ORIGIN` env var.
- Dev default: `http://localhost:5173` (Vite dev server).
- Credentials: enabled (`Access-Control-Allow-Credentials: true`).
- `CORS_ORIGIN` must NOT be `*` when credentials are enabled.

---

## 10. Dev Proxy (Vite)

The frontend Vite config proxies `/api` to the backend in development:

```js
// vite.config.js — server.proxy
{
  '/api': {
    target: 'http://localhost:3001',
    changeOrigin: true
  }
}
```

This means the frontend can call `/api/tasks` as a relative path with no base URL prefix.
