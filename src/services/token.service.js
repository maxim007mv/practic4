const jwt = require("jsonwebtoken");

const jwtSecret = process.env.JWT_SECRET || "supersecretkey";
const expiresIn = process.env.JWT_EXPIRES_IN || "1h";

function generateToken(payload) {
  return jwt.sign(payload, jwtSecret, { expiresIn });
}

function verifyToken(token) {
  return jwt.verify(token, jwtSecret);
}

module.exports = {
  generateToken,
  verifyToken
};
