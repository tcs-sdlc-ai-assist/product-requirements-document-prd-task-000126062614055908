# Task List Frontend

React SPA for task and list management, built with Vite and styled with Tailwind CSS.

## Tech Stack

- **UI Library:** React 18
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS 3
- **Routing:** React Router 6
- **HTTP Client:** Axios
- **Utilities:** clsx, PropTypes

## Setup

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The dev server starts on `http://localhost:5173` with a proxy that forwards `/api` requests to the backend at `http://localhost:3001`.

## Build

```bash
npm run build
```

Outputs production-ready static files to `dist/`.

To preview the production build locally:

```bash
npm run preview
```

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | _(empty)_ | API base URL — leave empty in development (the Vite proxy handles `/api` routing to the backend). Set to the production API origin when deploying. |

See `.env.example` for the template.

## Features

- **Authentication** — Login and registration with JWT-based sessions
- **Task CRUD** — Create, read, update, and delete tasks with priority and due dates
- **Task Toggling** — Mark tasks as complete/incomplete
- **List Management** — Organize tasks into custom lists
- **Dark Mode** — System-aware dark/light theme toggle
- **Responsive Design** — Mobile-first layout that works on all screen sizes
- **Search & Filter** — Find tasks by keyword, status, and priority

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── layout/       # App shell, header, sidebar
│   │   ├── lists/        # List-related components
│   │   ├── tasks/        # Task-related components
│   │   ├── ui/           # Reusable UI primitives
│   │   └── ProtectedRoute.jsx
│   ├── contexts/         # React context providers (auth, theme)
│   ├── pages/            # Route-level page components
│   │   ├── DashboardPage.jsx
│   │   ├── LandingPage.jsx
│   │   ├── ListsPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── TasksPage.jsx
│   ├── services/         # API client and service modules
│   ├── App.jsx           # Root component with routing
│   ├── index.css         # Tailwind directives and global styles
│   └── main.jsx          # Application entry point
├── .env.example          # Environment variable template
├── package.json          # Dependencies and scripts
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration
└── vite.config.js        # Vite build and dev-server configuration
```

## License

This project is private and proprietary.
