import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import axios from "axios";
import { OAuth2Client } from "google-auth-library";

const router = express.Router();

// GOOGLE CLIENT
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/* ============================
    REGISTER USER
============================ */
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ msg: "User already exists" });

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashed,
  });

  res.json({ msg: "Registered successfully" });
});

/* ============================
    NORMAL LOGIN
============================ */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ msg: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ msg: "Wrong password" });

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET
  );

  res.json({ token });
});

/* ============================
    GOOGLE LOGIN
============================ */
router.post("/google-login", async (req, res) => {
  try {
    const { token } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const { name, email } = ticket.getPayload();

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        password: "google-auth",
      });
    }

    const jwtToken = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET
    );

    res.json({ token: jwtToken });
  } catch (err) {
    res.status(400).json({ error: "Google login failed" });
  }
});

/* ============================
    FACEBOOK LOGIN
============================ */
router.post("/facebook-login", async (req, res) => {
  try {
    const { accessToken, userID } = req.body;

    const url = `https://graph.facebook.com/${userID}?fields=name,email&access_token=${accessToken}`;
    const response = await axios.get(url);

    const { name, email } = response.data;

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        password: "facebook-auth",
      });
    }

    const jwtToken = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET
    );

    res.json({ token: jwtToken });
  } catch (err) {
    res.status(400).json({ error: "Facebook login failed" });
  }
});

export default router;
