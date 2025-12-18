const mongoose = require('mongoose');
const { enneagram } = require('../../lib/dataOptions');
const commentSchema = new mongoose.Schema({
  profileId: {
    type: Number,
    ref: 'Profile',
    required: true
  },
  userId: {
    type: Number,
    ref: "User",
    required: true
  },
  content: String,
  votes: new mongoose.Schema({
    mbti: String,
    enneagram: String,
    zodiac: String
  }, { _id: false }),
  likes: [{ type: Number, ref: "User" }]
}, {
  timestamps: true
});

module.exports = mongoose.model("Comment", commentSchema);