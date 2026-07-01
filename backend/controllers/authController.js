import asyncHandler from "express-async-handler";
import crypto from "crypto";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// @desc Register new user
// @route POST /api/auth/register
const normalizeEmailQuery = (email) => ({
  email: email.trim().toLowerCase(),
});

export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const normalizedEmail = email?.trim().toLowerCase();

  if (!name || !normalizedEmail || !password) {
    res.status(400);
    throw new Error("Please provide name, email and password");
  }

  const userExists = await User.findOne(normalizeEmailQuery(normalizedEmail)).collation({ locale: "en", strength: 2 });
  if (userExists) {
    res.status(400);
    throw new Error("An account with this email already exists");
  }

  const user = await User.create({ name: name.trim(), email: normalizedEmail, password });

  res.status(201).json({
    success: true,
    user: user.toSafeObject(),
    token: generateToken(user._id),
  });
});

// @desc Login user
// @route POST /api/auth/login
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = email?.trim().toLowerCase();

  if (!normalizedEmail || !password) {
    res.status(400);
    throw new Error("Please provide email and password");
  }

  const user = await User.findOne(normalizeEmailQuery(normalizedEmail)).collation({ locale: "en", strength: 2 });
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    success: true,
    user: user.toSafeObject(),
    token: generateToken(user._id),
  });
});

// @desc Google OAuth login/signup (expects verified Google profile from frontend)
// @route POST /api/auth/google
export const googleAuth = asyncHandler(async (req, res) => {
  const { googleId, name, email, profilePhoto } = req.body;
  const normalizedEmail = email?.trim().toLowerCase();

  if (!googleId || !normalizedEmail) {
    res.status(400);
    throw new Error("Missing Google account details");
  }

  let user = await User.findOne({
    $or: [{ googleId }, normalizeEmailQuery(normalizedEmail)],
  }).collation({ locale: "en", strength: 2 });

  if (!user) {
    user = await User.create({ name, email: normalizedEmail, googleId, profilePhoto });
  } else if (!user.googleId) {
    user.googleId = googleId;
    await user.save();
  }

  res.json({
    success: true,
    user: user.toSafeObject(),
    token: generateToken(user._id),
  });
});

// @desc Get logged-in user's profile
// @route GET /api/auth/profile
export const getProfile = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user.toSafeObject ? req.user.toSafeObject() : req.user });
});

// @desc Update profile / preferences
// @route PUT /api/auth/profile
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.name = req.body.name ?? user.name;
  user.profilePhoto = req.body.profilePhoto ?? user.profilePhoto;
  if (req.body.preferences) {
    user.preferences = { ...user.preferences.toObject(), ...req.body.preferences };
  }
  if (req.body.password) {
    user.password = req.body.password;
  }

  const updated = await user.save();
  res.json({ success: true, user: updated.toSafeObject() });
});

// @desc Request password reset (generates token; emails it if SMTP configured, else returns it for dev)
// @route POST /api/auth/forgot-password
export const forgotPassword = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    // Do not reveal whether the email exists
    return res.json({ success: true, message: "If that account exists, a reset link has been sent." });
  }

  const resetToken = crypto.randomBytes(32).toString("hex");
  user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
  user.resetPasswordExpires = Date.now() + 30 * 60 * 1000; // 30 min
  await user.save();

  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

  // SMTP not configured in this scaffold -> log the link for local dev instead of sending email
  console.log(`🔑 Password reset link for ${user.email}: ${resetUrl}`);

  res.json({
    success: true,
    message: "If that account exists, a reset link has been sent.",
    devResetUrl: process.env.NODE_ENV !== "production" ? resetUrl : undefined,
  });
});

// @desc Reset password using token
// @route POST /api/auth/reset-password/:token
export const resetPassword = asyncHandler(async (req, res) => {
  const hashedToken = crypto.createHash("sha256").update(req.params.token).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    res.status(400);
    throw new Error("Reset link is invalid or has expired");
  }

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.json({ success: true, message: "Password updated successfully" });
});
