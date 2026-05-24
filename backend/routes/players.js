const express = require('express');
const router = express.Router();
const Player = require('../models/Player');
const protect = require('../middleware/auth');
const { isMongooseConnected, getMockData, saveMockData } = require('../utils/dbFallback');

// @route   GET /api/players
// @desc    Get all players (with optional search and filter by name, team, role)
// @access  Public
router.get('/', async (req, res) => {
  const { name, team, role } = req.query;

  if (!isMongooseConnected()) {
    try {
      const data = getMockData();
      let players = data.players || [];

      if (name) {
        players = players.filter(p => p.playerName.toLowerCase().includes(name.toLowerCase()));
      }
      if (team) {
        players = players.filter(p => p.team.toLowerCase().includes(team.toLowerCase()));
      }
      if (role) {
        players = players.filter(p => p.role === role);
      }

      // Sort by runs descending
      players.sort((a, b) => (b.runs || 0) - (a.runs || 0));

      return res.json({ success: true, count: players.length, data: players });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  let query = {};
  if (name) {
    query.playerName = { $regex: name, $options: 'i' };
  }
  if (team) {
    query.team = { $regex: team, $options: 'i' };
  }
  if (role) {
    query.role = role;
  }

  try {
    const players = await Player.find(query).sort({ runs: -1 });
    res.json({ success: true, count: players.length, data: players });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/players
// @desc    Add a new player
// @access  Private
router.post('/', protect, async (req, res) => {
  const { playerName, team, role, runs, wickets, matches, strikeRate } = req.body;

  if (!playerName || !team || !role) {
    return res.status(400).json({ success: false, message: 'Please provide playerName, team and role' });
  }

  if (!isMongooseConnected()) {
    try {
      const data = getMockData();
      const newPlayer = {
        _id: 'mock_p_' + Date.now(),
        playerName,
        team,
        role,
        runs: Number(runs) || 0,
        wickets: Number(wickets) || 0,
        matches: Number(matches) || 0,
        strikeRate: Number(strikeRate) || 0.0
      };
      data.players.push(newPlayer);
      saveMockData(data);
      return res.status(201).json({ success: true, data: newPlayer });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  try {
    const player = await Player.create({
      playerName,
      team,
      role,
      runs: runs || 0,
      wickets: wickets || 0,
      matches: matches || 0,
      strikeRate: strikeRate || 0.0
    });

    res.status(201).json({ success: true, data: player });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
