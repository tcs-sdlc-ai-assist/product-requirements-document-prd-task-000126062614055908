import sequelize from '../config/database.js';
import User from './User.js';
import Task from './Task.js';
import List from './List.js';

// User <-> Task associations
User.hasMany(Task, { foreignKey: 'userId', onDelete: 'CASCADE' });
Task.belongsTo(User, { foreignKey: 'userId' });

// User <-> List associations
User.hasMany(List, { foreignKey: 'userId', onDelete: 'CASCADE' });
List.belongsTo(User, { foreignKey: 'userId' });

// List <-> Task associations
List.hasMany(Task, { foreignKey: 'listId', onDelete: 'SET NULL' });
Task.belongsTo(List, { foreignKey: 'listId' });

export { sequelize, User, Task, List };
