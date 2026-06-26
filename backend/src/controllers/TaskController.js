import TaskRepository from '../repositories/TaskRepository.js';
import { ValidationError } from '../errors/index.js';

const PRIORITY_VALUES = ['low', 'medium', 'high'];
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$/;

function validateTaskInput(body, isUpdate = false) {
  const details = {};
  const { title, notes, priority, dueDate } = body;

  if (!isUpdate) {
    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      details.title = 'Title is required';
    } else if (title.length > 255) {
      details.title = 'Title must not exceed 255 characters';
    }
  } else if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      details.title = 'Title must be a non-empty string';
    } else if (title.length > 255) {
      details.title = 'Title must not exceed 255 characters';
    }
  }

  if (notes !== undefined && notes !== null) {
    if (typeof notes !== 'string') {
      details.notes = 'Notes must be a string';
    } else if (notes.length > 1024) {
      details.notes = 'Notes must not exceed 1024 characters';
    }
  }

  if (priority !== undefined && priority !== null) {
    if (!PRIORITY_VALUES.includes(priority)) {
      details.priority = 'Priority must be one of: low, medium, high';
    }
  }

  if (dueDate !== undefined && dueDate !== null) {
    if (typeof dueDate !== 'string' || !ISO_DATE_REGEX.test(dueDate)) {
      details.dueDate = 'Due date must be a valid ISO 8601 date-time string';
    } else {
      const parsed = new Date(dueDate);
      if (isNaN(parsed.getTime())) {
        details.dueDate = 'Due date must be a valid ISO 8601 date-time string';
      }
    }
  }

  if (Object.keys(details).length > 0) {
    throw new ValidationError('Validation failed', details);
  }
}

class TaskController {
  async create(req, res, next) {
    try {
      const { title, notes, dueDate, priority, listId, completed } = req.body;
      validateTaskInput(req.body, false);

      const task = await TaskRepository.createTask({
        title: title.trim(),
        notes: notes || null,
        dueDate: dueDate || null,
        priority: priority || null,
        listId: listId || null,
        completed: completed === true ? true : false,
        userId: req.userId,
      });

      res.status(201).json(task);
    } catch (err) {
      next(err);
    }
  }

  async getAll(req, res, next) {
    try {
      const { completed, search, sort } = req.query;
      const tasks = await TaskRepository.listTasks(req.userId, {
        completed,
        search,
        sort,
      });
      res.status(200).json(tasks);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const task = await TaskRepository.getTaskById(req.params.id, req.userId);
      res.status(200).json(task);
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      validateTaskInput(req.body, true);

      const allowedFields = ['title', 'notes', 'dueDate', 'priority', 'listId', 'completed'];
      const data = {};
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          data[field] = req.body[field];
        }
      }

      if (data.title && typeof data.title === 'string') {
        data.title = data.title.trim();
      }

      const task = await TaskRepository.updateTask(req.params.id, req.userId, data);
      res.status(200).json(task);
    } catch (err) {
      next(err);
    }
  }

  async toggleCompletion(req, res, next) {
    try {
      const task = await TaskRepository.toggleTaskCompletion(req.params.id, req.userId);
      res.status(200).json(task);
    } catch (err) {
      next(err);
    }
  }

  async remove(req, res, next) {
    try {
      await TaskRepository.deleteTask(req.params.id, req.userId);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}

export default new TaskController();
