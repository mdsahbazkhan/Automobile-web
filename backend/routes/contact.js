const express = require('express');
const { Contact } = require('../models');
const router = express.Router();

// GET contact info
router.get('/', async (req, res) => {
  try {
    let contact = await Contact.findOne();
    if (!contact) {
      // Create default contact if none exists
      contact = new Contact({
        phone: '+91 98765 43210',
        email: 'info@autocareranchi.com',
        address: '123 Main Road, Ranchi, Jharkhand',
        hours: 'Mon-Sat: 9AM-7PM'
      });
      await contact.save();
    }
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update contact info
router.put('/', async (req, res) => {
  try {
    let contact = await Contact.findOne();
    if (!contact) {
      contact = new Contact(req.body);
    } else {
      Object.assign(contact, req.body);
    }
    await contact.save();
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;