const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// 1. Register Logic (Ye aapka pehle se sahi chal raha hai)
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists!" });
    }
    const user = await User.create({ name, email, password });
    res.status(201).json({ message: "Registration successful!", user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Login Logic (AB YE WALA UPDATE KARO)
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Email check karo
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User nahi mila! Signup karo." });
    }

    // Password match karo (Bcrypt se compare hoga)
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Galat password!" });
    }

    // Token banao (JWT) - Ise yaad rakhne ke liye secret key chahiye hoti hai
    const token = jwt.sign({ id: user._id }, "MY_SECRET_KEY", { expiresIn: "1h" });

    res.status(200).json({
      message: "Login Successful!",
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { register, login };