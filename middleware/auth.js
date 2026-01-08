const jwt = require("jsonwebtoken");

const SECREAT_KEY = "Inderjit@123";

const authMiddleware = (req, res, next) => {
  try {
    console.log(req.headers.authorization);
    const token = req.headers.authorization?.split(" ")[1];

    console.log(token);
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    const decoded = jwt.verify(token, SECREAT_KEY);
    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

module.exports = authMiddleware;
