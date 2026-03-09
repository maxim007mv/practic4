const { readJson, writeJson, usersFilePath } = require("../utils/file-db");
const { validateRegistrationData, validateLoginData } = require("../utils/validators");
const sanitizeUser = require("../utils/sanitize-user");
const { createId } = require("../utils/id");
const passwordService = require("../services/password.service");
const tokenService = require("../services/token.service");

async function register(req, res, next) {
  try {
    const validationError = validateRegistrationData(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const email = req.body.email.trim().toLowerCase();
    const users = await readJson(usersFilePath);
    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      return res.status(400).json({ message: "Email is already in use" });
    }

    const hashedPassword = await passwordService.hashPassword(req.body.password);
    const user = {
      id: createId(),
      email,
      first_name: req.body.first_name.trim(),
      last_name: req.body.last_name.trim(),
      password: hashedPassword
    };

    users.push(user);
    await writeJson(usersFilePath, users);

    return res.status(201).json({
      message: "User registered successfully",
      user: sanitizeUser(user)
    });
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const validationError = validateLoginData(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const email = req.body.email.trim().toLowerCase();
    const users = await readJson(usersFilePath);
    const user = users.find((item) => item.email === email);

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await passwordService.comparePassword(req.body.password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = tokenService.generateToken({
      sub: user.id,
      email: user.email
    });

    return res.status(200).json({
      message: "Login successful",
      token,
      user: sanitizeUser(user)
    });
  } catch (error) {
    return next(error);
  }
}

async function getCurrentUser(req, res, next) {
  try {
    const users = await readJson(usersFilePath);
    const user = users.find((item) => item.id === req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      user: sanitizeUser(user)
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  register,
  login,
  getCurrentUser
};
