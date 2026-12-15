require('dotenv').config();
const { Client } = require('pg');

const users = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username VARCHAR(30) UNIQUE NOT NULL,
  is_member BOOLEAN DEFAULT FALSE,
  is_admin BOOLEAN DEFAULT FALSE,
  password TEXT NOT NULL
);`;

const messages = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  author VARCHAR(30) NOT NULL,
  message VARCHAR(280) NOT NULL,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  FOREIGN KEY (author) REFERENCES users (username) ON UPDATE CASCADE ON DELETE CASCADE
);`;

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  try {
    console.log('Creating tables...');
    await client.connect();
    await client.query(users);
    await client.query(messages);
    console.log('Done');
  } catch (err) {
    console.error('Error creating tables', err);
  } finally {
    await client.end();
  }
}

main();
