// Controller: contains the logic for a route.
// GET /api/health -> tells us the server is alive.
const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      status: 'ok',
      uptime: process.uptime(), // seconds since the server started
      timestamp: new Date().toISOString(),
    },
    message: 'Server is healthy',
  });
};

module.exports = { getHealth };
