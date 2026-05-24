const express = require('express');
const router = express.Router();
const Match = require('../models/Match');
const Commentary = require('../models/Commentary');
const protect = require('../middleware/auth');
const { isMongooseConnected, getMockData, saveMockData } = require('../utils/dbFallback');

// @route   GET /api/matches
// @desc    Get all matches
// @access  Public
router.get('/', async (req, res) => {
  if (!isMongooseConnected()) {
    try {
      const data = getMockData();
      return res.json({ success: true, count: data.matches.length, data: data.matches });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  try {
    const matches = await Match.find().sort({ createdAt: -1 });
    res.json({ success: true, count: matches.length, data: matches });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/matches/live
// @desc    Get active live matches
// @access  Public
router.get('/live', async (req, res) => {
  if (!isMongooseConnected()) {
    try {
      const data = getMockData();
      const match = data.matches.find(m => m.status === 'Live');
      if (!match) {
        return res.status(404).json({ success: false, message: 'No live matches running currently' });
      }
      return res.json({ success: true, data: match });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  try {
    const match = await Match.findOne({ status: 'Live' });
    if (!match) {
      return res.status(404).json({ success: false, message: 'No live matches running currently' });
    }
    res.json({ success: true, data: match });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/matches/:id
// @desc    Get a single match by ID
// @access  Public
router.get('/:id', async (req, res) => {
  const matchId = req.params.id;

  if (!isMongooseConnected()) {
    try {
      const data = getMockData();
      const match = data.matches.find(m => m._id === matchId);
      if (!match) {
        return res.status(404).json({ success: false, message: 'Match not found' });
      }
      return res.json({ success: true, data: match });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  try {
    const match = await Match.findById(matchId);
    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }
    res.json({ success: true, data: match });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/matches/:id
// @desc    Update match details/scores (Admin)
// @access  Private
router.put('/:id', protect, async (req, res) => {
  const matchId = req.params.id;

  if (!isMongooseConnected()) {
    try {
      const data = getMockData();
      const matchIndex = data.matches.findIndex(m => m._id === matchId);
      if (matchIndex === -1) {
        return res.status(404).json({ success: false, message: 'Match not found' });
      }

      // Merge updates
      const updatedMatch = {
        ...data.matches[matchIndex],
        ...req.body
      };

      data.matches[matchIndex] = updatedMatch;
      saveMockData(data);

      // Broadcast update via Socket.IO
      const io = req.app.get('socketio');
      if (io) {
        io.emit('matchUpdate', updatedMatch);
        console.log('Socket.io: Emitted matchUpdate for mock match:', updatedMatch._id);
      }

      return res.json({ success: true, data: updatedMatch });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  try {
    let match = await Match.findById(matchId);
    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }

    match = await Match.findByIdAndUpdate(matchId, req.body, {
      new: true,
      runValidators: true
    });

    // Broadcast update via Socket.IO
    const io = req.app.get('socketio');
    if (io) {
      io.emit('matchUpdate', match);
      console.log('Socket.io: Emitted matchUpdate for match:', match._id);
    }

    res.json({ success: true, data: match });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/matches/:id/commentary
// @desc    Get commentary for a match
// @access  Public
router.get('/:id/commentary', async (req, res) => {
  const matchId = req.params.id;

  if (!isMongooseConnected()) {
    try {
      const data = getMockData();
      const commentaries = (data.commentaries || []).filter(c => c.matchId === matchId);
      // Sort by createdAt descending
      commentaries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json({ success: true, count: commentaries.length, data: commentaries });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  try {
    const commentaries = await Commentary.find({ matchId }).sort({ createdAt: -1 });
    res.json({ success: true, count: commentaries.length, data: commentaries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/matches/:id/commentary
// @desc    Add commentary to a match (Admin)
// @access  Private
router.post('/:id/commentary', protect, async (req, res) => {
  const matchId = req.params.id;
  const { text, over, type } = req.body;

  if (!text || !over) {
    return res.status(400).json({ success: false, message: 'Please provide commentary text and over' });
  }

  if (!isMongooseConnected()) {
    try {
      const data = getMockData();
      const match = data.matches.find(m => m._id === matchId);
      if (!match) {
        return res.status(404).json({ success: false, message: 'Match not found' });
      }

      const commentary = {
        _id: 'mock_c_' + Date.now(),
        matchId,
        text,
        over,
        type: type || 'normal',
        createdAt: new Date().toISOString()
      };

      data.commentaries.push(commentary);
      saveMockData(data);

      // Broadcast new commentary via Socket.IO
      const io = req.app.get('socketio');
      if (io) {
        io.emit('commentaryUpdate', { matchId, commentary });
        console.log('Socket.io: Emitted commentaryUpdate for mock match:', matchId);
      }

      return res.status(201).json({ success: true, data: commentary });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  try {
    const match = await Match.findById(matchId);
    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }

    const commentary = await Commentary.create({
      matchId,
      text,
      over,
      type: type || 'normal'
    });

    // Broadcast new commentary via Socket.IO
    const io = req.app.get('socketio');
    if (io) {
      io.emit('commentaryUpdate', { matchId, commentary });
      console.log('Socket.io: Emitted commentaryUpdate for match:', matchId);
    }

    res.status(201).json({ success: true, data: commentary });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
