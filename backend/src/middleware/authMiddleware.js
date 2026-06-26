import jwtUtil from '../utils/JWTUtil.js';
import { AuthError } from '../errors/index.js';

export function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthError('Authentication required');
    }

    const token = authHeader.slice(7);

    if (!token) {
      throw new AuthError('Authentication required');
    }

    const decoded = jwtUtil.verify(token);
    req.userId = decoded.userId;

    next();
  } catch (err) {
    if (err instanceof AuthError) {
      next(err);
    } else {
      next(new AuthError('Authentication required'));
    }
  }
}
