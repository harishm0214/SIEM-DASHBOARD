const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

// Generate fake real-time logs
function generateLogs() {
  const types = ['SSH', 'HTTP', 'RDP', 'DNS'];
  const messages = [
    'Failed login attempt',
    'Brute force detected',
    'Port scan detected',
    'Suspicious connection'
  ];

  return {
    time: new Date().toLocaleTimeString(),
    type: types[Math.floor(Math.random() * types.length)],
    message: messages[Math.floor(Math.random() * messages.length)],
    severity: ['LOW','MEDIUM','HIGH','CRITICAL'][Math.floor(Math.random()*4)]
  };
}

// API endpoint
app.get('/logs', (req, res) => {
  const logs = Array.from({ length: 10 }, generateLogs);
  res.json(logs);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});