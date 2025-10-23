// User model: stores user name, email, hashed password, role and timestamps.
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'user' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
