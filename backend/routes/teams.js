const express = require('express');
const router = express.Router();
const Team = require('../models/Team');
const protect = require('../middleware/auth');
const { isMongooseConnected, getMockData, saveMockData } = require('../utils/dbFallback');

// @route   GET /api/teams
// @desc    Get all teams
// @access  Public
router.get('/', async (req, res) => {
  if (!isMongooseConnected()) {
    try {
      const data = getMockData();
      const teams = data.teams || [];
      // Sort by wins descending
      teams.sort((a, b) => (b.wins || 0) - (a.wins || 0));
      return res.json({ success: true, count: teams.length, data: teams });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  try {
    const teams = await Team.find().sort({ wins: -1 });
    res.json({ success: true, count: teams.length, data: teams });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/teams
// @desc    Add a new team
// @access  Private
router.post('/', protect, async (req, res) => {
  const { teamName, logo, captain, wins, losses } = req.body;

  if (!teamName || !captain) {
    return res.status(400).json({ success: false, message: 'Please provide team name and captain' });
  }

  if (!isMongooseConnected()) {
    try {
      const data = getMockData();
      const teamExists = data.teams.some(t => t.teamName.toLowerCase() === teamName.toLowerCase());
      if (teamExists) {
        return res.status(400).json({ success: false, message: 'Team already exists' });
      }

      const newTeam = {
        _id: 'mock_t_' + Date.now(),
        teamName,
        logo: logo || teamName.substring(0, 2).toUpperCase(),
        captain,
        wins: Number(wins) || 0,
        losses: Number(losses) || 0
      };
      data.teams.push(newTeam);
      saveMockData(data);
      return res.status(201).json({ success: true, data: newTeam });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  try {
    const teamExists = await Team.findOne({ teamName });
    if (teamExists) {
      return res.status(400).json({ success: false, message: 'Team already exists' });
    }

    const team = await Team.create({
      teamName,
      logo,
      captain,
      wins: wins || 0,
      losses: losses || 0
    });

    res.status(201).json({ success: true, data: team });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
