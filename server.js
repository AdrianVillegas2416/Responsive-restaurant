import express from 'express';
import Database from 'better-sqlite3';
import cors from 'cors';

const app = express();
const PORT = 3001;

// ── Database setup ──
const db = new Database('reservations.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS reservations (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT    NOT NULL,
    phone       TEXT    NOT NULL,
    date        TEXT    NOT NULL,
    time        TEXT    NOT NULL,
    party_size  INTEGER DEFAULT 2,
    notes       TEXT    DEFAULT '',
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// ── Middleware ──
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// ── POST /api/reservations — create ──
app.post('/api/reservations', (req, res) => {
  const { name, phone, date, time, party_size, notes } = req.body;
  if (!name || !phone || !date || !time) {
    return res.status(400).json({ error: 'Name, phone, date and time are required.' });
  }
  const stmt = db.prepare(
    'INSERT INTO reservations (name, phone, date, time, party_size, notes) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const result = stmt.run(name.trim(), phone.trim(), date, time, party_size || 2, notes || '');
  res.json({ success: true, id: result.lastInsertRowid });
});

// ── GET /api/reservations — list all ──
app.get('/api/reservations', (req, res) => {
  const rows = db.prepare(
    'SELECT * FROM reservations ORDER BY date ASC, time ASC'
  ).all();
  res.json(rows);
});

// ── DELETE /api/reservations/:id — remove ──
app.delete('/api/reservations/:id', (req, res) => {
  db.prepare('DELETE FROM reservations WHERE id = ?').run(Number(req.params.id));
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`\n  Reservation API → http://localhost:${PORT}/api/reservations\n`);
});
