const express = require('express');
const { FAQ } = require('../models');
const router = express.Router();

// GET all FAQs
router.get('/', async (req, res) => {
  try {
    const faqs = await FAQ.find();
    res.json(faqs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST new FAQ
router.post('/', async (req, res) => {
  try {
    const faq = new FAQ(req.body);
    await faq.save();
    res.json(faq);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update FAQ
router.put('/:id', async (req, res) => {
  try {
    const faq = await FAQ.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(faq);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE FAQ
router.delete('/:id', async (req, res) => {
  try {
    await FAQ.findByIdAndDelete(req.params.id);
    res.json({ message: 'FAQ deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;