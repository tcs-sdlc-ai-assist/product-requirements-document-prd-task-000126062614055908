# Task & List Management Application

A full-stack productivity application for managing tasks and lists, built with a React SPA frontend and a Node.js/Express REST API backend.

## Architecture

```
┌──────────────────┐       ┌──────────────────┐       ┌──────────────┐
│   React SPA      │──────▶│  Express API     │──────▶│   SQLite     │
│   (Vite)         │  /api │  (Node.js)       │       │   Database   │
│   Port 5173      │       │  Port 3001       │       │              │
└──────────────────┘       └──────────────────┘       └──────────────┘
```

- **Frontend:** React 18 SPA built with Vite, styled with Tailwind CSS
- **Backend:** Node.js / Express.js REST API with JWT authentication
- **Database:** SQLite (file-based, zero-config)
- **Auth:** JSON Web Tokens (JWT) with bcrypt password hashing

## Quick Start

### Prerequisites

- Node.js 20+
- npm 9+

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Start the backend

```bash
cd backend
cp .env.example .env
npm install
npm start
```

The API server starts on `http://localhost:3001`. A SQLite database and demo user are created automatically on first run.

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

The dev server starts on `http://localhost:5173` with a proxy that forwards `/api` requests to the backend.

### 4. Open the application

Navigate to [http://localhost:5173](http://localhost:5173) in your browser.

## Demo Credentials

A demo user is seeded automatically on first run:

| Field    | Value              |
|----------|--------------------|
| Email    | `demo@example.com` |
| Password | `Password123!`     |

## Docker

Run the entire stack with Docker Compose:

```bash
docker-compose up --build
```

- Frontend: [http://localhost:8080](http://localhost:8080)
- Backend API: [http://localhost:3001](http://localhost:3001)

Set a strong `JWT_SECRET` for production:

```bash
JWT_SECRET=your-strong-secret docker-compose up --build
```

## Project Structure

```
.
├── backend/                # Node.js / Express REST API
│   ├── src/
│   │   ├── config/         # Environment & database configuration
│   │   ├── controllers/    # Route handler logic
│   │   ├── middleware/      # Auth, rate-limiting, error handling
│   │   ├── models/         # Sequelize model definitions
│   │   ├── routes/         # Express router modules
│   │   ├── services/       # Business logic layer
│   │   ├── app.js          # Express app setup & middleware
│   │   ├── seed.js         # Demo user seeding
│   │   └── server.js       # Entry point — DB sync, seed, listen
│   ├── .env.example        # Backend environment template
│   ├── Dockerfile          # Backend container image
│   └── package.json        # Backend dependencies & scripts
│
├── frontend/               # React SPA (Vite)
│   ├── src/
│   │   ├── components/     # UI components (layout, tasks, lists, ui)
│   │   ├── contexts/       # React context providers
│   │   ├── pages/          # Route-level page components
│   │   ├── services/       # API client and service modules
│   │   ├── App.jsx         # Root component with routing
│   │   ├── index.css       # Tailwind directives and global styles
│   │   └── main.jsx        # Application entry point
│   ├── .env.example        # Frontend environment template
│   ├── Dockerfile          # Frontend container image
│   └── package.json        # Frontend dependencies & scripts
│
├── contract/
│   └── API_CONTRACT.md     # Full API contract documentation
│
├── docker-compose.yml      # Multi-service Docker orchestration
└── README.md               # This file
```

## Tech Stack

| Layer      | Technology                                    |
|------------|-----------------------------------------------|
| Frontend   | React 18, Vite 5, Tailwind CSS 3, React Router 6, Axios |
| Backend    | Node.js 20+, Express.js 4, Sequelize 6       |
| Database   | SQLite 3                                      |
| Auth       | JWT (jsonwebtoken), bcryptjs                  |
| Security   | Helmet, CORS, express-rate-limit              |

## API Documentation

For the full API contract including request/response shapes, validation rules, and error formats, see [`contract/API_CONTRACT.md`](contract/API_CONTRACT.md).

### Key Endpoints

| Method | Path                    | Description              | Auth     |
|--------|-------------------------|--------------------------|----------|
| POST   | `/api/auth/register`    | Register a new user      | No       |
| POST   | `/api/auth/login`       | Login and receive a JWT  | No       |
| GET    | `/api/health`           | Liveness probe           | No       |
| GET    | `/api/tasks`            | List / filter tasks      | Required |
| POST   | `/api/tasks`            | Create a task            | Required |
| GET    | `/api/tasks/:id`        | Get a task by ID         | Required |
| PUT    | `/api/tasks/:id`        | Update a task            | Required |
| PATCH  | `/api/tasks/:id/toggle` | Toggle task completion   | Required |
| DELETE | `/api/tasks/:id`        | Delete a task            | Required |
| GET    | `/api/lists`            | List all lists           | Required |
| POST   | `/api/lists`            | Create a list            | Required |
| GET    | `/api/lists/:id`        | Get a list by ID         | Required |
| PUT    | `/api/lists/:id`        | Update a list            | Required |
| DELETE | `/api/lists/:id`        | Delete a list            | Required |

## Environment Variables

### Backend (`backend/.env.example`)

| Variable       | Default                              | Description                          |
|----------------|--------------------------------------|--------------------------------------|
| `PORT`         | `3001`                               | Server listen port                   |
| `NODE_ENV`     | `development`                        | Environment mode                     |
| `JWT_SECRET`   | `dev-jwt-secret-change-me`           | JWT signing secret                   |
| `JWT_EXPIRES_IN` | `1h`                               | JWT token expiry duration            |
| `CORS_ORIGIN`  | `http://localhost:5173`              | Allowed CORS origin                  |
| `DB_PATH`      | `./database.sqlite`                  | SQLite database file path            |

### Frontend (`frontend/.env.example`)

| Variable       | Default   | Description                                              |
|----------------|-----------|----------------------------------------------------------|
| `VITE_API_URL` | _(empty)_ | API base URL — leave empty for dev proxy                 |

## License

This project is private and proprietary.
