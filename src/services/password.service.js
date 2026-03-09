const bcrypt = require("bcrypt");

const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;

function hashPassword(password) {
  return bcrypt.hash(password, saltRounds);
}

function comparePassword(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword);
}

module.exports = {
  hashPassword,
  comparePassword
};
