const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// API: list available comics
app.get('/api/comics', (req, res) => {
  const imagesDir = path.join(__dirname, 'public', 'images');
  const comics = fs.readdirSync(imagesDir, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => {
      const pages = fs.readdirSync(path.join(imagesDir, d.name))
        .filter(f => /\.(svg|png|jpg|jpeg|webp)$/i.test(f))
        .sort();
      return {
        id: d.name,
        title: d.name.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        pages: pages.map(p => `/images/${d.name}/${p}`),
        pageCount: pages.length
      };
    })
    .filter(c => c.pageCount > 0);
  res.json(comics);
});

app.listen(PORT, () => {
  console.log(`TheComicApp running at http://localhost:${PORT}`);
});
