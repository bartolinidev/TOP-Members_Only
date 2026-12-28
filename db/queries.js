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

const createUser = async ({
  username,
  is_member = false,
  is_admin = false,
  password,
}) => {
  const { rows } = await pool.query(
    `
  INSERT INTO users (username, is_member, is_admin, password)
  VALUES ($1, $2, $3, $4)
  RETURNING id, username, is_member, is_admin
  `,
    [username, is_member, is_admin, password],
  );

  return rows[0];
};

module.exports = {
  getMessages,
  getUserByUsername,
  getUserById,
  createUser,
};
