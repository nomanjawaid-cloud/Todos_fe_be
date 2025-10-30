import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserModel } from "../postgres/postgres.js";

const ACCESS_TOKEN_EXP = "15m";
const REFRESH_TOKEN_EXP = "7d";

const createAccessToken = (user) =>
  jwt.sign({ id: user.id }, process.env.JWT_SECRET || "your-secret-key", {
    expiresIn: ACCESS_TOKEN_EXP,
  });

const createRefreshToken = (user) =>
  jwt.sign(
    { id: user.id, tokenVersion: user.tokenVersion ?? 0 },
    process.env.JWT_REFRESH_SECRET || "your-refresh-secret-key",
    { expiresIn: REFRESH_TOKEN_EXP }
  );

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const existingUser = await UserModel.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = await UserModel.create({
      name,
      email,
      passwordHash,
    });

    const accessToken = createAccessToken(user);
    const refreshToken = createRefreshToken(user);

    res.cookie("jid", refreshToken, {
      httpOnly: true,
      path: "/auth/refresh",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      accessToken,
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const user = await UserModel.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: "user not found" });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    const accessToken = createAccessToken(user);
    const refreshToken = createRefreshToken(user);

    res.cookie("jid", refreshToken, {
      httpOnly: true,
      path: "/auth/refresh",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      accessToken,
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const refresh = async (req, res) => {
  const token = req.cookies.jid;
  if (!token) return res.status(401).json({ ok: false });

  try {
    const payload = jwt.verify(
      token,
      process.env.JWT_REFRESH_SECRET || "your-refresh-secret-key"
    );
    const user = await UserModel.findByPk(payload.id);
    if (!user) return res.status(401).json({ ok: false });

    const accessToken = createAccessToken(user);
    const refreshToken = createRefreshToken(user);

    res.cookie("jid", refreshToken, {
      httpOnly: true,
      path: "/auth/refresh",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      ok: true,
      accessToken,
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    return res.status(401).json({ ok: false });
  }
};

export const logout = async (req, res) => {
  res.clearCookie("jid", { path: "/auth/refresh" });
  res.json({ ok: true });
};

export const me = async (req, res) => {
  const userId = req.userId;
  if (!userId) return res.status(401).json({ message: "Not authenticated" });

  const user = await UserModel.findByPk(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json({ id: user.id, name: user.name, email: user.email });
};
