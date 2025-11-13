const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
// Serve static files from the frontend folder
app.use(express.static(__dirname + '/frontend'));

// Serve index.html when visiting the root URL
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/frontend/index.html');
});
const PORT = process.env.PORT || 3000;

// GET all showtimes
app.get('/api/showtimes', (req, res) => {
  db.query('SELECT * FROM showtimes', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET one showtime
app.get('/api/showtimes/:id', (req, res) => {
  db.query('SELECT * FROM showtimes WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Not found' });
    res.json(results[0]);
  });
});

// POST new showtime
app.post('/api/showtimes', (req, res) => {
  const { movie_title } = req.body;
  db.query('INSERT INTO showtimes (movie_title) VALUES (?)', [movie_title], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, movie_title });
  });
});

// PUT update showtime
app.put('/api/showtimes/:id', (req, res) => {
  const { movie_title } = req.body;
  db.query('UPDATE showtimes SET movie_title = ? WHERE id = ?', [movie_title, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Updated successfully' });
  });
});

// DELETE showtime
app.delete('/api/showtimes/:id', (req, res) => {
  db.query('DELETE FROM showtimes WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Deleted successfully' });
  });
});

app.listen(PORT, () => {
  console.log(`🎬 Server running on http://localhost:${PORT}`);
});