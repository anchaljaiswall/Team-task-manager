const Project = require("../models/Project");

// Create Project function
const createProject = async (req, res) => {
  try {
    const project = new Project({ admin: req.user.id });
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Projects function
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// EXPORT Logic (Ye sabse zaroori hai)
module.exports = { createProject, getProjects };