const mongoose = require('mongoose');

const batsmanStatsSchema = new mongoose.Schema({
  playerName: { type: String, required: true },
  runs: { type: Number, default: 0 },
  balls: { type: Number, default: 0 },
  strikeRate: { type: Number, default: 0.0 },
  isStriker: { type: Boolean, default: false }
});

const bowlerStatsSchema = new mongoose.Schema({
  playerName: { type: String, required: true },
  overs: { type: String, default: '0.0' },
  wickets: { type: Number, default: 0 },
  runsConceded: { type: Number, default: 0 },
  economy: { type: Number, default: 0.0 }
});

const matchSchema = new mongoose.Schema({
  teamA: {
    type: String,
    required: [true, 'Please add team A name']
  },
  teamB: {
    type: String,
    required: [true, 'Please add team B name']
  },
  teamALogo: {
    type: String,
    default: ''
  },
  teamBLogo: {
    type: String,
    default: ''
  },
  scoreA: {
    type: String,
    default: '0/0'
  },
  scoreB: {
    type: String,
    default: '0/0'
  },
  oversA: {
    type: String,
    default: '0.0'
  },
  oversB: {
    type: String,
    default: '0.0'
  },
  currentBatting: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Live', 'Upcoming', 'Completed'],
    default: 'Upcoming'
  },
  matchStatusText: {
    type: String,
    default: 'Match yet to start'
  },
  venue: {
    type: String,
    default: 'Cricket Stadium'
  },
  winProbability: {
    type: Number,
    default: 50 // percentage probability that teamA wins
  },
  batsmen: [batsmanStatsSchema],
  bowlers: [bowlerStatsSchema]
}, { timestamps: true });

module.exports = mongoose.model('Match', matchSchema);
