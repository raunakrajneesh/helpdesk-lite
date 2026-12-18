const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getJwtSecret() {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is required");
  }
  return process.env.JWT_SECRET;
}

function validateCredentials(body, includeName = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Request body is required";
  }

  if (includeName && (typeof body.name !== "string" || !body.name.trim())) {
    return "Name is required";
  }
  if (typeof body.email !== "string" || !body.email.trim()) {
    return "Email is required";
  }
  if (!EMAIL_PATTERN.test(body.email.trim())) {
    return "Email must be valid";
  }
  if (typeof body.password !== "string" || !body.password) {
    return "Password is required";
  }
  if ([...body.password].length < 6) {
    return "Password must be at least 6 characters";
  }
  if (Buffer.byteLength(body.password, "utf8") > 72) {
    return "Password must not exceed 72 UTF-8 bytes";
  }

  return null;
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

function signToken(user, secret) {
  return jwt.sign({ sub: user._id.toString(), role: user.role }, secret, {
    expiresIn: "1d",
  });
}

exports.register = async (req, res, next) => {
  const validationError = validateCredentials(req.body, true);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  try {
    const secret = getJwtSecret();
    const user = new User({
      name: req.body.name.trim(),
      email: req.body.email.trim().toLowerCase(),
      password: req.body.password,
    });
    await user.save();

    return res.status(201).json({
      token: signToken(user, secret),
      user: publicUser(user),
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: "Email is already registered" });
    }
    return next(err);
  }
};

exports.login = async (req, res, next) => {
  const validationError = validateCredentials(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  try {
    const secret = getJwtSecret();
    const user = await User.findOne({
      email: req.body.email.trim().toLowerCase(),
    }).select("+password");

    if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    return res.json({
      token: signToken(user, secret),
      user: publicUser(user),
    });
  } catch (err) {
    return next(err);
  }
};
