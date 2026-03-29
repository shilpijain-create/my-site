require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());

// Serve all static files from the my-site directory
app.use(express.static(__dirname));

// Route /api/chat to the serverless handler
app.post('/api/chat', async (req, res) => {
  try {
    const handler = require('./api/chat');
    await handler(req, res);
  } catch (err) {
    console.error('Handler error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Route /api/generate-proposal to the stub handler
app.post('/api/generate-proposal', async (req, res) => {
  try {
    const handler = require('./api/generate-proposal');
    await handler(req, res);
  } catch (err) {
    console.error('Handler error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n  Dev server running at http://localhost:${PORT}\n`);
});
