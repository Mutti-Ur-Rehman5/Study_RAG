import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const updateStreak = async (user) => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (!user.lastActiveDate) {
    user.currentStreak = 1;
    user.lastActiveDate = now;
    await user.save();
    return;
  }

  const lastActive = new Date(user.lastActiveDate);
  const lastActiveDateOnly = new Date(lastActive.getFullYear(), lastActive.getMonth(), lastActive.getDate());

  const diffTime = today - lastActiveDateOnly;
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    user.currentStreak += 1;
    user.lastActiveDate = now;
    await user.save();
  } else if (diffDays > 1) {
    user.currentStreak = 1;
    user.lastActiveDate = now;
    await user.save();
  } else {
    // Same day (diffDays === 0 or negative due to timezone anomalies), just update lastActiveDate
    user.lastActiveDate = now;
    await user.save();
  }
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required" });
  }

  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(400).json({ message: "Email already registered" });
  }

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ 
    name, 
    email, 
    password: hashed,
    currentStreak: 1,
    lastActiveDate: new Date()
  });

  const token = signToken(user._id);

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(201).json({
    token,
    user: { id: user._id, name: user.name, email: user.email, currentStreak: user.currentStreak },
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  await updateStreak(user);

  const token = signToken(user._id);

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    token,
    user: { id: user._id, name: user.name, email: user.email, currentStreak: user.currentStreak },
  });
};

export const getMe = async (req, res) => {
  await updateStreak(req.user);
  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      currentStreak: req.user.currentStreak,
    },
  });
};

export const logout = async (_req, res) => {
  res.cookie("token", "", { httpOnly: true, expires: new Date(0) });
  res.json({ message: "Logged out" });
};
