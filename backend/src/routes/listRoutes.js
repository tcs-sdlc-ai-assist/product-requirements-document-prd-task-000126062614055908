import { Router } from 'express';
import ListController from '../controllers/ListController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', (req, res, next) => ListController.getAll(req, res, next));
router.post('/', (req, res, next) => ListController.create(req, res, next));
router.get('/:id', (req, res, next) => ListController.getById(req, res, next));
router.put('/:id', (req, res, next) => ListController.update(req, res, next));
router.delete('/:id', (req, res, next) => ListController.remove(req, res, next));

export default router;
