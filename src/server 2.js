const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Sample gear data
let gear = [
  { id: 1, name: 'Striper Jig Head', description: '1oz jig head for soft plastics' },
  { id: 2, name: 'Topwater Plug', description: 'Walk-the-dog style lure for stripers' }
];

// Routes
app.get('/gear', (req, res) => {
  res.json(gear);
});

app.get('/gear/:id', (req, res) => {
  const item = gear.find((g) => g.id === parseInt(req.params.id));
  item ? res.json(item) : res.status(404).send('Not found');
});

app.post('/gear', (req, res) => {
  const newItem = { id: Date.now(), ...req.body };
  gear.push(newItem);
  res.status(201).json(newItem);
});

app.put('/gear/:id', (req, res) => {
  const index = gear.findIndex((g) => g.id === parseInt(req.params.id));
  if (index !== -1) {
    gear[index] = { ...gear[index], ...req.body };
    res.json(gear[index]);
  } else {
    res.status(404).send('Not found');
  }
});

app.delete('/gear/:id', (req, res) => {
  const index = gear.findIndex((g) => g.id === parseInt(req.params.id));
  if (index !== -1) {
    const deleted = gear.splice(index, 1);
    res.json(deleted[0]);
  } else {
    res.status(404).send('Not found');
  }
});

// Start server
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
