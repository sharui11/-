const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  teacher: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  day: {
    type: Number,
    required: true,
    min: 1,
    max: 7
  },
  startTime: {
    type: String,
    required: true
  },
  endTime: {
    type: String,
    required: true
  },
  weekRange: {
    type: String,
    default: '全周'
  },
  credits: {
    type: Number,
    default: 3,
    min: 1,
    max: 6
  },
  color: {
    type: String,
    default: '#4CAF50'
  }
});

module.exports = mongoose.model('Course', courseSchema);