/**
 * Main application entry point for the RESTful Todo API.
 * Configures the Express application with required middlewares, routing, and error handling.
 */

// Load environment variables
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const todoRoutes = require('./routes/todoRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Log HTTP requests in development format
app.use(morgan('dev'));

// Enable Cross-Origin Resource Sharing
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// Base health check route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to the Todo API. Access endpoints under /api/todos'
  });
});

// Register API routes
app.use('/api/todos', todoRoutes);

// Handle unknown route paths (404)
app.use(notFound);

// Register global error handler middleware
app.use(errorHandler);

// Start listening for HTTP requests
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
