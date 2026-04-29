const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// All routes redirect to index.html (SPA behavior)
app.get('/*splat', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 FarmBuddy running at http://localhost:${PORT}`);
  console.log(`🎨 Access dashboard with Dark/Light theme toggle`);
});
