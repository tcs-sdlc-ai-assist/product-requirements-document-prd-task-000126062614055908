import bcrypt from 'bcryptjs';
import UserRepository from '../repositories/UserRepository.js';
import jwtUtil from '../utils/JWTUtil.js';
import { AuthError, ConflictError, ValidationError } from '../errors/index.js';

class AuthService {
  async register(email, password) {
    const existing = await UserRepository.findByEmail(email);
    if (existing) {
      throw new ConflictError('Email already registered');
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await UserRepository.createUser({ email, passwordHash });

    return {
      id: user.id,
      email: user.email,
    };
  }

  async login(email, password) {
    const user = await UserRepository.findByEmail(email);
    if (!user) {
      throw new AuthError('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new AuthError('Invalid email or password');
    }

    const token = jwtUtil.sign({ userId: user.id });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
      },
    };
  }
}

export default new AuthService();
