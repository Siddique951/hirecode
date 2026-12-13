// Central place to read environment variables.
// Other files import from here instead of using process.env directly.
const dotenv = require('dotenv');

// Load variables from server/.env into process.env (quiet: no console log)
dotenv.config({ quiet: true });

const config = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
};

module.exports = config;
