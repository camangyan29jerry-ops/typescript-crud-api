import { Sequelize } from 'sequelize';
import { db } from './db';
import { UserModel } from '../users/user.model';

beforeAll(async () => {
  // Use SQLite in-memory database for testing
  const sequelize = new Sequelize('sqlite::memory:', {
    logging: false
  });

  db.sequelize = sequelize;

  // Import and initialize models
  const { initUserModel } = await import('../users/user.model');
  db.User = initUserModel(sequelize) as typeof UserModel;

  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await db.sequelize.close();
});
