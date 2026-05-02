const express = require("express");
const router = express.Router();
// Yahan login ke saath register bhi dalo
const { login, register } = require("../controllers/authController");

router.post("/register", register); // Ye line missing hogi
router.post("/login", login);

module.exports = router;