import bcrypt from "bcryptjs";
import { findUserByEmail, createUser } from "../queries/user.queries.js";
import { generateToken } from "../utils/jwt.js";
import { id } from "zod/locales";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: false, // set to false for development/testing
  sameSite: "Strict",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

const register = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    return res.status(409).json({ message: "User already exists" });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  const user = await createUser(email, hashedPassword);

  const token = generateToken({ id: user.id, role: user.role });

  // Store token in cookie
  res.cookie("token", token, COOKIE_OPTIONS);

  res.status(201).json({ id: user.id, email: user.email, token });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = generateToken({ id: user.id, role: user.role });

  // Store token in cookie
  res.cookie("token", token, COOKIE_OPTIONS);

  res.json({ id:user.id,email:user.email ,token});
};

const logout = async (req, res) => {
  // Destroy cookie by setting expiration to past
  res.cookie("token", "", { ...COOKIE_OPTIONS, maxAge: 0 });
  res
    .status(200)
    .json({ status: "success", message: "Logged out successfully" });
};

export { register, login, logout };
