const pool = require("../config/database");

const createUser = async (username, email, hash) => {
  const sql = `INSERT INTO Users (username, email, password_hash) 
                 VALUES ($1, $2, $3) 
                 RETURNING id, username, email`;
  const params = [username, email, hash];

  const result = await pool.query(sql, params);
  return result.rows[0];
};

const findUserByUsername = async (username) => {
  const sql = `SELECT * FROM Users WHERE username = $1`;
  const params = [username];

  const result = await pool.query(sql, params);
  return result.rows[0];
};

module.exports = {
  createUser,
  findUserByUsername,
};
