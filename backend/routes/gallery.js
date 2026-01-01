const express = require('express');
const { Gallery } = require('../models');
const router = express.Router();

// GET all gallery images
router.get('/', async (req, res) => {
  try {
    const images = await Gallery.find();
    res.json(images);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST new gallery image
router.post('/', async (req, res) => {
  try {
    const image = new Gallery(req.body);
    await image.save();
    res.json(image);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE gallery image
router.delete('/:id', async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ message: 'Image deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;