import { Task, List } from '../models/index.js';
import { Op } from 'sequelize';
import { NotFoundError } from '../errors/index.js';

const SORTABLE_FIELDS = ['createdAt', 'dueDate', 'priority', 'title'];

class TaskRepository {
  async createTask(data) {
    const task = await Task.create(data);
    return task;
  }

  async getTaskById(id, userId) {
    const task = await Task.findOne({ where: { id, userId } });
    if (!task) {
      throw new NotFoundError('Task not found');
    }
    return task;
  }

  async listTasks(userId, { completed, search, sort } = {}) {
    const where = { userId };

    if (completed !== undefined && completed !== null) {
      where.completed = completed === 'true' || completed === true;
    }

    if (search && typeof search === 'string' && search.trim().length > 0) {
      const searchTerm = `%${search.trim()}%`;
      where[Op.or] = [
        { title: { [Op.like]: searchTerm } },
        { notes: { [Op.like]: searchTerm } },
      ];
    }

    const order = [];
    if (sort && typeof sort === 'string') {
      const [field, direction] = sort.split(':');
      if (SORTABLE_FIELDS.includes(field)) {
        const dir = direction && direction.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
        order.push([field, dir]);
      }
    }

    if (order.length === 0) {
      order.push(['createdAt', 'DESC']);
    }

    const tasks = await Task.findAll({ where, order });
    return tasks;
  }

  async updateTask(id, userId, data) {
    const task = await Task.findOne({ where: { id, userId } });
    if (!task) {
      throw new NotFoundError('Task not found');
    }
    await task.update(data);
    return task;
  }

  async toggleTaskCompletion(id, userId) {
    const task = await Task.findOne({ where: { id, userId } });
    if (!task) {
      throw new NotFoundError('Task not found');
    }
    await task.update({ completed: !task.completed });
    return task;
  }

  async deleteTask(id, userId) {
    const task = await Task.findOne({ where: { id, userId } });
    if (!task) {
      throw new NotFoundError('Task not found');
    }
    await task.destroy();
  }

  async reassignTasks(fromListId, toListId, userId) {
    await Task.update(
      { listId: toListId },
      { where: { listId: fromListId, userId } },
    );
  }

  async deleteTasksByListId(listId, userId) {
    await Task.destroy({ where: { listId, userId } });
  }
}

export default new TaskRepository();
