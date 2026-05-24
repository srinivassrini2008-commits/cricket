const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  playerName: {
    type: String,
    required: [true, 'Please add a player name']
  },
  team: {
    type: String,
    required: [true, 'Please specify the team name']
  },
  role: {
    type: String,
    required: [true, 'Please specify the role (Batsman, Bowler, All-Rounder, Wicket-Keeper)'],
    enum: ['Batsman', 'Bowler', 'All-Rounder', 'Wicket-Keeper']
  },
  runs: {
    type: Number,
    default: 0
  },
  wickets: {
    type: Number,
    default: 0
  },
  matches: {
    type: Number,
    default: 0
  },
  strikeRate: {
    type: Number,
    default: 0.0
  }
}, { timestamps: true });

module.exports = mongoose.model('Player', playerSchema);
