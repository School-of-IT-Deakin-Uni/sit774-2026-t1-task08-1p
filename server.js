const express = require('express');
const path = require('path');
const logger = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;

// Sports array
const sports = ['Football', 'Basketball', 'Tennis', 'Swimming'];

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Express Server' });
});

app.get('/api/health', (req, res) => {
  console.log('Health check endpoint hit');
  console.log(`host: ${req.host}   port: ${req.hostname}`);
  res.json({ status: 'OK', timestamp: new Date() });
});

app.get('/api/sports', (req, res) => {
  res.json(sports);
});

app.post('/api/sports', (req, res) => {
  const { sport } = req.body;
  if (sport) {
    if( sport === 'Cricket' ) {
      return res.status(400).json({ error: 'Cricket is not allowed!' });
    }
    if( sports.find(s => s.toLowerCase() === sport.toLowerCase()) ) {
      return res.status(400).json({ error: `Sport ${sport} already exists!` });
    }

    sports.push(sport);
    res.status(201).json({ message: 'Sport added', sports });
  } else {
    res.status(400).json({ error: 'Sport name is required' });
  }
});

app.delete('/api/sports', (req, res) => {
  sports.length = 0;
  res.json({ message: 'All sports removed', sports });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Type Ctrl+C to shut down the web server`);
});
