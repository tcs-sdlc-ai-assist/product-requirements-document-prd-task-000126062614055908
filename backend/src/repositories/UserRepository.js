import { User } from '../models/index.js';

class UserRepository {
  async findByEmail(email) {
    const user = await User.findOne({ where: { email } });
    return user || null;
  }

  async createUser({ email, passwordHash }) {
    const user = await User.create({ email, passwordHash });
    return user;
  }

  async findById(id) {
    const user = await User.findByPk(id);
    return user || null;
  }
}

export default new UserRepository();
