import { Sequelize, ModelStatic, Model } from 'sequelize';
import config from '../../config.json';

// Define the shape of our db object
export interface Database {
  sequelize: Sequelize;
  User: ModelStatic<Model>;
}

// Initialize as empty object, populated during initialize()
const db = {} as Database;

export async function initialize(): Promise<void> {
  const { host, port, user, password, database } = config.database;

  const sequelize = new Sequelize(database, user, password, {
    host,
    port,
    dialect: 'mysql',
    logging: false,
  });

  // Authenticate connection
  await sequelize.authenticate();
  console.log('✅ Database connection established.');

  // Attach sequelize instance to db
  db.sequelize = sequelize;

  // Import and initialize models
  const { initUserModel } = await import('../users/user.model');
  db.User = initUserModel(sequelize) as ModelStatic<Model>;

  // Sync all models (creates/alters tables)
  await sequelize.sync({ alter: true });
  console.log('✅ All models synced.');
}

export { db };
