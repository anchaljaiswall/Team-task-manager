const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

// Database Connect
connectDB();

// Middlewares
app.use(cors()); // Isse frontend-backend connect ho payenge
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Backend API Mast Chal Rahi Hai! 🚀");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("========================================");
  console.log(`Server running on port ${PORT} 🔥`);
  console.log("========================================");
});