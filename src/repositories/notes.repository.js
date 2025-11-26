const pool = require("../config/database");

const create = async (title, description, userId) => {
  const sql = `INSERT INTO Notes (title, description, user_id) 
                 VALUES ($1, $2, $3) 
                 RETURNING *`;
  const params = [title, description, userId];
  const res = await pool.query(sql, params);
  return res.rows[0];
};

const findAllByUser = async (userId) => {
  const sql = `SELECT * FROM Notes WHERE user_id = $1`;
  const params = [userId];
  const res = await pool.query(sql, params);
  return res.rows;
};

const findById = async (noteId, userId) => {
  const sql = `SELECT * FROM Notes WHERE id = $1 AND user_id = $2`;
  const params = [noteId, userId];
  const res = await pool.query(sql, params);
  return res.rows[0];
};

const update = async (noteId, title, description, userId) => {
  const sql = `UPDATE Notes SET title = $1, description = $2 
                 WHERE id = $3 AND user_id = $4 
                 RETURNING *`;
  const params = [title, description, noteId, userId];
  const res = await pool.query(sql, params);
  return res.rows[0];
};

const remove = async (noteId, userId) => {
  const sql = `DELETE FROM Notes WHERE id = $1 AND user_id = $2`;
  const params = [noteId, userId];
  await pool.query(sql, params);
};

module.exports = { create, findAllByUser, findById, update, remove };
