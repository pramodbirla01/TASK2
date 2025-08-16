import app from './app';
import { env } from './config/env';
import sequelize from './config/db';
import { createAdminIfNotExists } from './services/authService';
import './models/category';
import './models/service';
import './models/servicePriceOption';

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully');
    await sequelize.sync();
    await createAdminIfNotExists();
    app.listen(env.port, () => {
      console.log(`Server is running on port ${env.port}`);
    });
  } catch (err) {
    console.error('Unable to connect to the database:', err);
  }
};

startServer();
