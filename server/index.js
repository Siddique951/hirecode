// Entry point of the HireCode API server.
const express = require('express');
const config = require('./config');
const healthRoutes = require('./routes/healthRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Built-in middleware: parse JSON request bodies into req.body
app.use(express.json());

// Routes (all API routes live under /api)
app.use('/api/health', healthRoutes);

// These two must come AFTER all routes
app.use(notFound); // no route matched -> 404
app.use(errorHandler); // any error -> one consistent JSON response

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port} (${config.nodeEnv})`);
});
