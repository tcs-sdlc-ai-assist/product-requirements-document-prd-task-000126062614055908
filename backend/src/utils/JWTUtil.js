import jwt from 'jsonwebtoken';
import env from '../config/environment.js';
import { AuthError } from '../errors/index.js';

class JWTUtil {
  constructor() {
    this.secret = env.JWT_SECRET;
    this.expiresIn = env.JWT_EXPIRES_IN;
  }

  sign(payload) {
    return jwt.sign(payload, this.secret, {
      algorithm: 'HS256',
      expiresIn: this.expiresIn,
    });
  }

  verify(token) {
    try {
      return jwt.verify(token, this.secret, { algorithms: ['HS256'] });
    } catch (err) {
      throw new AuthError('Invalid or expired token');
    }
  }
}

export default new JWTUtil();
