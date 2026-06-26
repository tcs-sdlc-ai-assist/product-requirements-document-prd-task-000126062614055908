import ListRepository from '../repositories/ListRepository.js';
import { ValidationError } from '../errors/index.js';

function validateListInput(body) {
  const details = {};
  const { title } = body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    details.title = 'Title is required';
  } else if (title.length > 255) {
    details.title = 'Title must not exceed 255 characters';
  }

  if (Object.keys(details).length > 0) {
    throw new ValidationError('Validation failed', details);
  }
}

class ListController {
  async create(req, res, next) {
    try {
      validateListInput(req.body);

      const list = await ListRepository.createList({
        title: req.body.title.trim(),
        userId: req.userId,
      });

      res.status(201).json(list);
    } catch (err) {
      next(err);
    }
  }

  async getAll(req, res, next) {
    try {
      const lists = await ListRepository.listLists(req.userId);
      res.status(200).json(lists);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const list = await ListRepository.getListById(req.params.id, req.userId);
      res.status(200).json(list);
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      validateListInput(req.body);

      const list = await ListRepository.updateList(req.params.id, req.userId, {
        title: req.body.title.trim(),
      });

      res.status(200).json(list);
    } catch (err) {
      next(err);
    }
  }

  async remove(req, res, next) {
    try {
      const { reassignTo } = req.query;
      await ListRepository.deleteList(req.params.id, req.userId, reassignTo || null);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}

export default new ListController();
