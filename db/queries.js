const pool = require('./pool');

const getMessages = async () => {
  const { rows } = await pool.query(`
    SELECT 
      id,
      author,
      message,
      timestamp
    FROM messages
    ORDER BY timestamp DESC, id DESC;
  `);
  return rows;
};

const getUserByUsername = async ({ username }) => {
  const { rows } = await pool.query(
    `
    SELECT id, username, password FROM users WHERE username = $1;
  `,
    [username],
  );
  return rows;
};

const getUserById = async ({ id }) => {
  const { rows } = await pool.query(
    `
    SELECT id, username, is_member, is_admin FROM users WHERE id = $1;
  `,
    [id],
  );
  return rows;
};

module.exports = {
  getMessages,
  getUserByUsername,
  getUserById,
};
