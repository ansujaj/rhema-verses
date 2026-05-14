import express from 'express';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();

function loadVerses() {
  const data = readFileSync(join(__dirname, '..', 'data', 'verses.json'), 'utf8');
  return JSON.parse(data);
}

// GET /api/verses - all verses
router.get('/', (req, res) => {
  const verses = loadVerses();
  res.json(verses);
});

// GET /api/verses/categories - list all categories
router.get('/categories', (req, res) => {
  const verses = loadVerses();
  const categories = Object.keys(verses);
  res.json(categories);
});

// GET /api/verses/random - random verse from any category
router.get('/random', (req, res) => {
  const verses = loadVerses();
  const categories = Object.keys(verses);
  const randomCat = categories[Math.floor(Math.random() * categories.length)];
  const catVerses = verses[randomCat];
  const randomVerse = catVerses[Math.floor(Math.random() * catVerses.length)];
  res.json({ category: randomCat, ...randomVerse });
});

// GET /api/verses/:category - verses for a specific category
router.get('/:category', (req, res) => {
  const verses = loadVerses();
  const category = req.params.category;
  if (!verses[category]) {
    return res.status(404).json({ error: `Category "${category}" not found` });
  }
  res.json(verses[category]);
});

// GET /api/verses/:category/random - random verse from a category
router.get('/:category/random', (req, res) => {
  const verses = loadVerses();
  const category = req.params.category;
  if (!verses[category]) {
    return res.status(404).json({ error: `Category "${category}" not found` });
  }
  const catVerses = verses[category];
  const randomVerse = catVerses[Math.floor(Math.random() * catVerses.length)];
  res.json({ category, ...randomVerse });
});

export default router;
