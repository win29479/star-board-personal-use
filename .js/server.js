import express from 'express';
import cors from 'cors';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: './server/server.env' });

const app = express();
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });

app.use(cors());
app.use(express.json());

// GET all boards
app.get('/boards', async (req, res) => {
  const result = await db.query('SELECT * FROM boards ORDER BY created_at DESC');
  res.json(result.rows);
});

// POST create a board
app.post('/boards', async (req, res) => {
  const { name, color, description } = req.body;
  const result = await db.query(
    'INSERT INTO boards (name, color, description) VALUES ($1, $2, $3) RETURNING *',
    [name, color, description]
  );
  res.json(result.rows[0]);
});

// ... all other routes follow the same pattern

app.listen(3000, () => console.log('API running on http://localhost:3000'));