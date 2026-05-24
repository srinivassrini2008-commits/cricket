const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  teamName: {
    type: String,
    required: [true, 'Please add a team name'],
    unique: true
  },
  logo: {
    type: String,
    default: ''
  },
  captain: {
    type: String,
    required: [true, 'Please add a captain name']
  },
  wins: {
    type: Number,
    default: 0
  },
  losses: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('Team', teamSchema);
