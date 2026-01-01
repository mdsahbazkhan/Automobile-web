const express = require('express');
const { Team } = require('../models');
const router = express.Router();

// GET all team members
router.get('/', async (req, res) => {
  try {
    const team = await Team.find();
    res.json(team);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST new team member
router.post('/', async (req, res) => {
  try {
    const member = new Team(req.body);
    await member.save();
    res.json(member);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update team member
router.put('/:id', async (req, res) => {
  try {
    const member = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(member);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE team member
router.delete('/:id', async (req, res) => {
  try {
    await Team.findByIdAndDelete(req.params.id);
    res.json({ message: 'Team member deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;