import { List, Task } from '../models/index.js';
import sequelize from '../config/database.js';
import { NotFoundError, ConflictError } from '../errors/index.js';
import TaskRepository from './TaskRepository.js';

class ListRepository {
  async createList(data) {
    const existing = await List.findOne({
      where: { title: data.title, userId: data.userId },
    });
    if (existing) {
      throw new ConflictError('A list with this title already exists');
    }
    const list = await List.create(data);
    return list;
  }

  async getListById(id, userId) {
    const list = await List.findOne({
      where: { id, userId },
      attributes: {
        include: [
          [
            sequelize.fn('COUNT', sequelize.col('Tasks.id')),
            'taskCount',
          ],
        ],
      },
      include: [
        {
          model: Task,
          attributes: [],
        },
      ],
      group: ['List.id'],
      subQuery: false,
    });
    if (!list) {
      throw new NotFoundError('List not found');
    }
    return list;
  }

  async listLists(userId) {
    const lists = await List.findAll({
      where: { userId },
      attributes: {
        include: [
          [
            sequelize.fn('COUNT', sequelize.col('Tasks.id')),
            'taskCount',
          ],
        ],
      },
      include: [
        {
          model: Task,
          attributes: [],
        },
      ],
      group: ['List.id'],
      subQuery: false,
      order: [['createdAt', 'ASC']],
    });
    return lists;
  }

  async updateList(id, userId, data) {
    const list = await List.findOne({ where: { id, userId } });
    if (!list) {
      throw new NotFoundError('List not found');
    }

    if (data.title && data.title !== list.title) {
      const duplicate = await List.findOne({
        where: { title: data.title, userId },
      });
      if (duplicate) {
        throw new ConflictError('A list with this title already exists');
      }
    }

    await list.update(data);
    return list;
  }

  async deleteList(id, userId, reassignTo) {
    const list = await List.findOne({ where: { id, userId } });
    if (!list) {
      throw new NotFoundError('List not found');
    }

    if (reassignTo) {
      const targetList = await List.findOne({
        where: { id: reassignTo, userId },
      });
      if (!targetList) {
        throw new NotFoundError('Target list for reassignment not found');
      }
      await TaskRepository.reassignTasks(id, reassignTo, userId);
    } else {
      await TaskRepository.reassignTasks(id, null, userId);
    }

    await list.destroy();
  }
}

export default new ListRepository();
