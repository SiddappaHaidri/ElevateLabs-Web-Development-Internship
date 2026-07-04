// middleware/logger.js
// Simple request logging middleware
// Logs: [timestamp] METHOD url

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next(); // pass control to the next middleware/route handler
};

module.exports = logger;
