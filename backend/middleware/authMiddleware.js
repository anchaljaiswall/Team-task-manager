const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ message: "Token nahi mila, access denied!" });
  }

  try {
    // Dhyaan dein: "MY_SECRET_KEY" wahi honi chahiye jo login ke waqt use ki thi
    const decoded = jwt.verify(token, "MY_SECRET_KEY");
    req.user = decoded; 
    next();
  } catch (err) {
    res.status(401).json({ message: "Token valid nahi hai!" });
  }
};

module.exports = authMiddleware;