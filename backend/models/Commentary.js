const mongoose = require('mongoose');

const commentarySchema = new mongoose.Schema({
  matchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Match',
    required: true
  },
  text: {
    type: String,
    required: [true, 'Please add commentary text']
  },
  over: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['wicket', 'four', 'six', 'normal'],
    default: 'normal'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Commentary', commentarySchema);
