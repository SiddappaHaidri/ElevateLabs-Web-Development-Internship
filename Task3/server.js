// server.js
// Entry point of the Book Management REST API

const express = require('express');
const booksRouter = require('./routes/books');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// ------------------- Global Middleware -------------------

// Parse incoming JSON request bodies
app.use(express.json());

// Custom request logging middleware (logs method, url, timestamp)
app.use(logger);

// ------------------- Root Route -------------------
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Book Management REST API',
    documentation: 'See README.md for full API documentation',
  });
});

// ------------------- Routes -------------------
app.use('/books', booksRouter);

// ------------------- 404 Handler -------------------
// Runs when no route matches the request
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// ------------------- Global Error Handler -------------------
// Must be defined last, after all other app.use() and routes calls
app.use(errorHandler);

// ------------------- Start Server -------------------
app.listen(PORT, () => {
  console.log(`✅ Book Management API running at http://localhost:${PORT}`);
});

module.exports = app;
