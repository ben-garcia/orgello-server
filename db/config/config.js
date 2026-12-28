require('dotenv').config();

module.exports = {
  development: {
    database: process.env.DB_NAME,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    dialect: process.env.DB_DIALECT,
  },
  production: {
    username: 'root',
    password: null,
    database: 'test_db_production',
    host: '127.0.0.1',
    dialect: 'postgres',
  },
};
