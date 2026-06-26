import { Router } from 'express';
import TaskController from '../controllers/TaskController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', (req, res, next) => TaskController.getAll(req, res, next));
router.post('/', (req, res, next) => TaskController.create(req, res, next));
router.get('/:id', (req, res, next) => TaskController.getById(req, res, next));
router.put('/:id', (req, res, next) => TaskController.update(req, res, next));
router.patch('/:id/toggle', (req, res, next) => TaskController.toggleCompletion(req, res, next));
router.delete('/:id', (req, res, next) => TaskController.remove(req, res, next));

export default router;
