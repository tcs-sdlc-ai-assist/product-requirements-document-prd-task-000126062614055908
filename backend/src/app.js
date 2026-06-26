import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import env from './config/environment.js';
import authRoutes from './routes/authRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import listRoutes from './routes/listRoutes.js';

const app = express();

// Security headers
app.use(helmet());

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
app.use(cors({
  origin: env.CORS_ORIGIN,
  credentials: true,
}));

/**
 * Mount all route modules on the app and register the
 * error-handling middleware AFTER all routes.
 * Called from server.js after DB sync and seeding.
 */
export function mountRoutes() {
  // Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/health', healthRoutes);
  app.use('/api/tasks', taskRoutes);
  app.use('/api/lists', listRoutes);

  // ---------- Error-handling middleware (must be LAST) ----------
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal server error';

    const response = { error: message };

    if (err.details) {
      response.details = err.details;
    }

    if (env.NODE_ENV !== 'production' && statusCode === 500) {
      console.error(err);
    }

    res.status(statusCode).json(response);
  });
}

export default app;
