import { Router } from 'express';
import AuthController from '../controllers/AuthController.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/register', authLimiter, (req, res, next) => AuthController.register(req, res, next));
router.post('/login', authLimiter, (req, res, next) => AuthController.login(req, res, next));

export default router;
