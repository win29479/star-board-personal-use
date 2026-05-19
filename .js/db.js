// server/db.js
import pg from 'pg';
import 'dotenv/config';

const { Pool } = pg;

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

db.connect()
  .then(() => console.log('✦ Connected to PostgreSQL'))
  .catch(err => {
    console.error('DB connection failed:', err.message);
    process.exit(1);
  });

export default db;