import AuthService from '../services/AuthService.js';
import { ValidationError } from '../errors/index.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateAuthInput(email, password) {
  const details = {};

  if (!email || typeof email !== 'string' || email.trim().length === 0) {
    details.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(email)) {
    details.email = 'Email must be a valid email address';
  } else if (email.length > 255) {
    details.email = 'Email must not exceed 255 characters';
  }

  if (!password || typeof password !== 'string' || password.length === 0) {
    details.password = 'Password is required';
  } else if (password.length < 8) {
    details.password = 'Password must be at least 8 characters';
  } else if (password.length > 72) {
    details.password = 'Password must not exceed 72 characters';
  }

  if (Object.keys(details).length > 0) {
    throw new ValidationError('Validation failed', details);
  }
}

class AuthController {
  async register(req, res, next) {
    try {
      const { email, password } = req.body;
      validateAuthInput(email, password);

      await AuthService.register(email, password);

      res.status(201).json({ message: 'Registration successful' });
    } catch (err) {
      next(err);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      validateAuthInput(email, password);

      const result = await AuthService.login(email, password);

      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }
}

export default new AuthController();
