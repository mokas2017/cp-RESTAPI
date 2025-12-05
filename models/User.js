// models/User.js
const mongoose = require('mongoose');
// Define the User schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    trim: true,
    minlength: 6
  },
  phone: {
    type: String
  }
});
// Create the User model
const User = mongoose.model('User', userSchema);
// Export the User model
module.exports = User;