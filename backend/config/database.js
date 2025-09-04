const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'school_management',
  port: process.env.DB_PORT || 3306,
};

let connection;

const getConnection = async () => {
  if (!connection) {
    try {
      // First connect without database to create it if needed
      const tempConnection = await mysql.createConnection({
        host: dbConfig.host,
        user: dbConfig.user,
        password: dbConfig.password,
        port: dbConfig.port,
      });

      // Create database if it doesn't exist
      await tempConnection.execute(`CREATE DATABASE IF NOT EXISTS ${dbConfig.database}`);
      await tempConnection.end();

      // Now connect to the specific database
      connection = await mysql.createConnection(dbConfig);
      console.log('Connected to MySQL database');

      // Create schools table if it doesn't exist
      const createTableQuery = `
        CREATE TABLE IF NOT EXISTS schools (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name TEXT NOT NULL,
          address TEXT NOT NULL,
          city TEXT NOT NULL,
          state TEXT NOT NULL,
          contact VARCHAR(15) NOT NULL,
          image TEXT,
          email_id VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `;

      await connection.execute(createTableQuery);
      console.log('Schools table created or already exists');

    } catch (error) {
      console.error('Database connection error:', error);
      throw error;
    }
  }
  return connection;
};

const executeQuery = async (query, params = []) => {
  try {
    const conn = await getConnection();
    const [results] = await conn.execute(query, params);
    return results;
  } catch (error) {
    console.error('Query execution error:', error);
    throw error;
  }
};

module.exports = {
  getConnection,
  executeQuery
};