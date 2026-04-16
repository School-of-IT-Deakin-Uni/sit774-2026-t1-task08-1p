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

// << Route handlers for /api/sports >>

// Handler for a GET request to return the list of sports - return the sports array as JSON
// ...

// Handler for a POST request to add a new sport - add the sport to the sports array
// ... also check if the sport is already in the array (case-insensitive) and return an error if it is
// ...

// Handler for a DELETE request to delete all sports - empty the sports array
// ...

// << End of route handlers for /api/sports >>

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
