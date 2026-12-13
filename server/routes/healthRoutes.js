// Router: maps URL + HTTP method to a controller function.
const express = require('express');
const { getHealth } = require('../controllers/healthController');

const router = express.Router();

// Mounted at /api/health in index.js, so '/' here means /api/health
router.get('/', getHealth);

module.exports = router;
