const { Pool } = require("pg");
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

async function createTables() {
  try {
    await pool.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp";');

    await pool.query(`
    CREATE TABLE IF NOT EXISTS Users (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        username TEXT NOT NULL UNIQUE,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL
    );
  `);
    console.log("Tabel Users siap!");

    await pool.query(`
            CREATE TABLE IF NOT EXISTS Notes (
                id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                title TEXT NOT NULL,
                description TEXT,
                user_id UUID NOT NULL REFERENCES Users(id) ON DELETE CASCADE
            );
        `);
    console.log("Tabel Notes siap!");
  } catch (err) {
    console.error("Gagal membuat tabel:", err);
  }
}
createTables();

module.exports = pool;
