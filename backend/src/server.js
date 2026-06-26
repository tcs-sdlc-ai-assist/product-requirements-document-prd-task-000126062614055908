import app, { mountRoutes } from './app.js';
import sequelize from './config/database.js';
import env from './config/environment.js';
import { seedDatabase } from './seed.js';

async function start() {
  try {
    // Sync database (do not force-drop tables)
    await sequelize.sync({ force: false });
    console.log('Database synced successfully');

    // Seed demo data
    await seedDatabase();

    // Mount all routes and error handler
    mountRoutes();

    // Start listening
    app.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT} in ${env.NODE_ENV} mode`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

start();
