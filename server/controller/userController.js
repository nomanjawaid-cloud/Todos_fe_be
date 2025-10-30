import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../server/index.js"; // adjust path to your models
import { Op } from "sequelize";

const ACCESS_TOKEN_EXP = "15m"; // short-lived
const REFRESH_TOKEN_EXP = "7d"; // longer-lived

const createAccessToken = (user) =>
  jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: ACCESS_TOKEN_EXP,
  });
const createRefreshToken = (user) =>
  jwt.sign(
    { id: user.id, tokenVersion: user.tokenVersion ?? 0 },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: REFRESH_TOKEN_EXP }
  );

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password || !name)
    return res.status(400).json({ message: "Missing fields" });
  const existing = await User.findOne({ where: { email } });
  if (existing) return res.status(409).json({ message: "User already exists" });

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);
  const user = await User.create({ name, email, passwordHash });

  // create tokens
  const accessToken = createAccessToken(user);
  const refreshToken = createRefreshToken(user);

  // set refresh token cookie (httpOnly)
  res.cookie("jid", refreshToken, {
    httpOnly: true,
    path: "/auth/refresh",
    sameSite: "lax",
    // secure: true, // enable in production
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    user: { id: user.id, name: user.name, email: user.email },
    accessToken,
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Missing fields" });

  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ message: "Invalid credentials" });

  const accessToken = createAccessToken(user);
  const refreshToken = createRefreshToken(user);

  res.cookie("jid", refreshToken, {
    httpOnly: true,
    path: "/auth/refresh",
    sameSite: "lax",
    // secure: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    user: { id: user.id, name: user.name, email: user.email },
    accessToken,
  });
};

export const refresh = async (req, res) => {
  const token = req.cookies.jid;
  if (!token) return res.status(401).json({ ok: false });

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  } catch (err) {
    return res.status(401).json({ ok: false });
  }

  const user = await User.findByPk(payload.id);
  if (!user) return res.status(401).json({ ok: false });

  // optionally check tokenVersion if you want server-side revocation
  const accessToken = createAccessToken(user);
  const refreshToken = createRefreshToken(user);
  res.cookie("jid", refreshToken, {
    httpOnly: true,
    path: "/auth/refresh",
    sameSite: "lax",
    // secure: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    ok: true,
    accessToken,
    user: { id: user.id, name: user.name, email: user.email },
  });
};

export const logout = async (req, res) => {
  // Clear cookie
  res.clearCookie("jid", { path: "/auth/refresh" });
  res.json({ ok: true });
};

export const me = async (req, res) => {
  // Protected route, access token parsed by middleware
  const userId = req.userId;
  if (!userId) return res.status(401).json({ message: "Not authenticated" });
  const user = await User.findByPk(userId);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ id: user.id, name: user.name, email: user.email });
};
