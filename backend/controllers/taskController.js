const Task = require("../models/Task");

// 1. Naya Task banane ke liye
const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    // req.user humein middleware se milega
    const newTask = await Task.create({
      title,
      description,
      user: req.user.id 
    });
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Saare Tasks dekhne ke liye
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createTask, getTasks };