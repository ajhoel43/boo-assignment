const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  _id: Number,
  name: {
    type: String,
    required: true,
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("User", userSchema);