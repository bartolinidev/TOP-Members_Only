const pool = require('./pool');

const allMessages = async () => {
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

module.exports = {
  allMessages,
};
