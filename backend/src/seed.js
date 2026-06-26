import bcryptjs from 'bcryptjs';
import { User } from './models/index.js';

/**
 * Seed the database with a demo user.
 * Idempotent — skips creation if the user already exists.
 */
export async function seedDatabase() {
  try {
    const existingUser = await User.findOne({ where: { email: 'demo@example.com' } });

    if (existingUser) {
      console.log('Seed: demo user already exists — skipping');
      return;
    }

    const passwordHash = bcryptjs.hashSync('Password123!', 12);

    await User.create({
      email: 'demo@example.com',
      passwordHash,
    });

    console.log('Seed: demo user created (demo@example.com)');
  } catch (error) {
    console.error('Seed: failed to seed database:', error);
    throw error;
  }
}
