
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
app.use(cors());
app.use(express.json());

const getDatabaseStatus = () => {
  switch (mongoose.connection.readyState) {
    case 1:
      return 'connected';
    case 2:
      return 'connecting';
    case 3:
      return 'disconnecting';
    default:
      return 'disconnected';
  }
};

const formatConnectionError = (error) => {
  const message = String(error?.message || error);
  const redactedMessage = MONGODB_URI
    ? message.replaceAll(MONGODB_URI, '[redacted MongoDB URI]')
    : message;

  return redactedMessage.replace(
    /(mongodb(?:\+srv)?:\/\/)[^@\s]+@/gi,
    '$1[redacted]@'
  );
};

const requireDatabase = (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: 'Database is not ready.',
      database: getDatabaseStatus()
    });
  }

  next();
};

// Home route
app.get('/', (req, res) => {
  res.send('JobTrack Backend is running!');
});

app.get('/health/ready', (req, res) => {
  const database = getDatabaseStatus();
  const ready = database === 'connected';

  res.status(ready ? 200 : 503).json({
    status: ready ? 'ready' : 'not_ready',
    database
  });
});

// Job routes
const jobRoutes = require('./routes/jobRoutes');
app.use('/api/jobs', requireDatabase, jobRoutes);

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on('error', (error) => {
  console.error('HTTP server failed to start:', error.message);
  process.exitCode = 1;
});

mongoose.connection.on('connected', () => {
  console.log('MongoDB connected successfully.');
});

mongoose.connection.on('disconnected', () => {
  console.error('MongoDB disconnected; database-dependent requests are unavailable.');
});

mongoose.connection.on('error', (error) => {
  console.error('MongoDB connection error:', formatConnectionError(error));
});

if (!MONGODB_URI) {
  console.error('MongoDB connection unavailable: MONGODB_URI is not configured.');
} else {
  mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 })
    .catch((error) => {
      console.error('MongoDB initial connection failed:', formatConnectionError(error));
    });
}
