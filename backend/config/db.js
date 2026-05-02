const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/teamtask");
    console.log("MongoDB Connected... ✅"); // Ye message aana chahiye
  } catch (err) {
    console.error("Database connection error:", err.message);
  }
};

module.exports = connectDB;