const config = require('../config');

// Central error handler.
// Express knows this is an error handler because it has 4 arguments (err, req, res, next).
// Any error thrown in a route (or passed with next(err)) ends up here.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  // Log full error on the server for debugging
  console.error(err);

  res.status(statusCode).json({
    success: false,
    data: null,
    // Hide internal error details from users in production
    message:
      statusCode === 500 && config.nodeEnv === 'production'
        ? 'Internal server error'
        : err.message || 'Internal server error',
  });
};

module.exports = errorHandler;
