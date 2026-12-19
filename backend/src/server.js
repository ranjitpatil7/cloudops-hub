require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');

const resourceRoutes = require('./routes/resourceRoutes');
const incidentRoutes = require('./routes/incidentRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Mount API routes
app.use('/api/resources', resourceRoutes);
app.use('/api/incidents', incidentRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);

  if (err.name === 'CastError' || err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message || 'Invalid request' });
  }

  res.status(500).json({ message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();