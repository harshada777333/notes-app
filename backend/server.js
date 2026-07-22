const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/notes', (req, res) => {
  const notes = db.get('notes').value();
  res.json(notes);
});

app.post('/notes', (req, res) => {
  const { text } = req.body;
  const newNote = { id: Date.now(), text: text };
  db.get('notes').push(newNote).write();
  res.json(newNote);
});

app.delete('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  db.get('notes').remove({ id: id }).write();
  res.json({ message: 'deleted' });
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
