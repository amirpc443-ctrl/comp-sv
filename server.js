const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 10000;
const ROOT_DIR = __dirname;

app.use(express.static(ROOT_DIR, { index: false }));

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true });
});

app.get('*', (_req, res) => {
  const candidates = ['pc_laptop_1_2.html', 'pc_laptop_1.html', 'index.html'];
  for (const name of candidates) {
    const p = path.join(ROOT_DIR, name);
    if (fs.existsSync(p)) {
      return res.sendFile(p);
    }
  }
  return res.status(404).send('HTML file not found');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
