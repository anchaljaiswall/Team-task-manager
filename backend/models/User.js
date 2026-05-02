const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// Password hash karne ka logic (Updated for Async/Await)
userSchema.pre('save', async function () {
  // Agar password change nahi hua toh kuch mat karo
  if (!this.isModified('password')) {
    return; 
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    // Yahan next() ki zaroorat nahi hai
  } catch (err) {
    throw err; // Error ko throw karo
  }
});

module.exports = mongoose.model('User', userSchema);