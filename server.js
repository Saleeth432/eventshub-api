const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

const eventsFilePath = path.join(__dirname, 'data', 'events.json');

// Middleware
app.use(express.json());
app.use(cors());

// GET /api/events
app.get('/api/events', (req, res) => {
  fs.readFile(eventsFilePath, 'utf-8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Could not read events data' });
    }

    try {
      const events = JSON.parse(data);
      res.json(events);
    } catch (parseErr) {
      res.status(500).json({ error: 'Data corrupted' });
    }
  });
});

// POST /api/events
app.post('/api/events', (req, res) => {
  const { title, description, date, location, maxAttendees } = req.body;

  if (!title || !date || !location || !maxAttendees || typeof maxAttendees !== 'number' || maxAttendees <= 0) {
    return res.status(400).json({ error: 'Invalid event data' });
  }

  const newEvent = {
    eventId: "EVT-" + Date.now(),
    title,
    description: description || "",
    date,
    location,
    maxAttendees,
    currentAttendees: 0,
    status: "upcoming"
  };

  fs.readFile(eventsFilePath, 'utf-8', (err, data) => {
    let events = [];

    if (!err) {
      try {
        events = JSON.parse(data);
      } catch {
        events = [];
      }
    }

    events.push(newEvent);

    fs.writeFile(eventsFilePath, JSON.stringify(events, null, 2), (writeErr) => {
      if (writeErr) {
        return res.status(500).json({ error: 'Could not save event' });
      }

      res.status(201).json(newEvent);
    });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
