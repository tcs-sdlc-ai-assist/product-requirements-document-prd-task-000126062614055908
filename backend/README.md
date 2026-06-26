# Task List Backend

Node.js / Express.js REST API for task and list management with JWT authentication.

## Tech Stack

- **Runtime:** Node.js 20+
- **Framework:** Express.js 4
- **ORM:** Sequelize 6
- **Database:** SQLite (file-based, zero-config)
- **Auth:** JSON Web Tokens (JWT) via jsonwebtoken + bcryptjs
- **Security:** Helmet, CORS, express-rate-limit

## Setup

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Copy the environment template and configure
cp .env.example .env
# Edit .env and set a strong JWT_SECRET for production

# 3. Install dependencies
npm install

# 4. Start the server
npm start
# Or for development with auto-reload:
npm run dev
```

The server starts on `http://localhost:3001` by default. The database file (`database.sqlite`) is created automatically on first run, and a demo user is seeded.

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3001` | Server listen port |
| `NODE_ENV` | `development` | Environment (`development` \| `production`) |
| `JWT_SECRET` | `dev-jwt-secret-change-me` | JWT signing secret — **must** be changed in production |
| `JWT_EXPIRES_IN` | `1h` | JWT token expiry duration |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed CORS origin (frontend dev server) |
| `DB_PATH` | `./database.sqlite` | SQLite database file path |

## API Endpoints

For the full API contract (request/response shapes, validation rules, error format), see [`../contract/API_CONTRACT.md`](../contract/API_CONTRACT.md).

### Authentication (no auth required)

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login and receive a JWT |

### Health (no auth required)

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/health` | Liveness probe |

### Tasks (JWT required)

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/tasks` | List / filter / search tasks |
| `POST` | `/api/tasks` | Create a task |
| `GET` | `/api/tasks/:id` | Get a task by ID |
| `PUT` | `/api/tasks/:id` | Update a task |
| `PATCH` | `/api/tasks/:id/toggle` | Toggle task completion |
| `DELETE` | `/api/tasks/:id` | Delete a task |

### Lists (JWT required)

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/lists` | List all lists |
| `POST` | `/api/lists` | Create a list |
| `GET` | `/api/lists/:id` | Get a list by ID |
| `PUT` | `/api/lists/:id` | Update a list |
| `DELETE` | `/api/lists/:id` | Delete a list |

## Demo Credentials

A demo user is seeded automatically on first run:

| Field | Value |
|---|---|
| Email | `demo@example.com` |
| Password | `Password123!` |

## Project Structure

```
backend/
├── src/
│   ├── config/          # Environment & database configuration
│   ├── controllers/     # Route handler logic
│   ├── middleware/       # Auth, rate-limiting, error handling
│   ├── models/          # Sequelize model definitions
│   ├── routes/          # Express router modules
│   ├── services/        # Business logic layer
│   ├── app.js           # Express app setup & middleware
│   ├── seed.js          # Demo user seeding
│   └── server.js        # Entry point — DB sync, seed, listen
├── .env.example         # Environment variable template
└── package.json         # Dependencies & scripts
```

## License

This project is private and proprietary.
