const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const express = require('express');
const mongoose = require('mongoose');
const quizRoutes = require('./routes/quiz');
const scoreRoutes = require('./routes/scores');

const app = express();
const port = Number(process.env.PORT) || 5000;
const mongoUri = process.env.MONGODB_URI;

app.use(express.json({ limit: '10kb' }));

app.use((req, res, next) => {
  const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:5173';
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  return next();
});

app.get('/api/health', (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;
  res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'ok' : 'unavailable',
    database: databaseConnected ? 'connected' : 'disconnected',
  });
});

app.use('/api/quiz', quizRoutes);
app.use('/api/scores', scoreRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found.' });
});

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ error: 'Request body must be valid JSON.' });
  }

  console.error(error);
  return res.status(500).json({ error: 'An unexpected server error occurred.' });
});

function sanitizeMongoErrorMessage(message) {
  return String(message || '').replace(
    /mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi,
    '[REDACTED_MONGODB_URI]'
  );
}

function getMongoErrorDiagnostics(error) {
  const diagnostics = {
    name: error.name || 'Error',
    message: sanitizeMongoErrorMessage(error.message),
    code: error.code || null,
  };
  const reason = error.reason;

  if (reason) {
    const servers =
      reason.servers && typeof reason.servers[Symbol.iterator] === 'function'
        ? Array.from(reason.servers.values())
        : [];

    diagnostics.serverSelection = {
      topologyType: reason.type || reason.constructor.name,
      servers: servers.map((server) => ({
        type: server.type,
        error: server.error
          ? {
              name: server.error.name || 'Error',
              code: server.error.code || null,
              message: sanitizeMongoErrorMessage(server.error.message),
            }
          : null,
      })),
    };
  }

  return diagnostics;
}

async function startServer() {
  if (!mongoUri) {
    throw new Error('MONGODB_URI is required. Set it in the backend environment.');
  }

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
  } catch (error) {
    console.error('MongoDB connection failed:', JSON.stringify(getMongoErrorDiagnostics(error)));
    throw new Error(
      'Unable to connect to MongoDB. Check MONGODB_URI, the Atlas IP access list, and database user settings.'
    );
  }

  app.listen(port, () => {
    console.log(`Christmas Quiz Arena API listening on port ${port}`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Unable to start the API:', error.message);
    process.exitCode = 1;
  });
}

module.exports = app;
