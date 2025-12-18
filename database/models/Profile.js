const mongoose = require('mongoose');
const profileSchema = new mongoose.Schema({
  _id: Number, // override default _id
  name: {
    type: String,
    required: true
  },
  description: String,
  mbti: String,
  enneagram: String,
  variant: String,
  tritype: Number,
  socionics: String,
  sloan: String,
  psyche: String,
  image: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Profile", profileSchema);