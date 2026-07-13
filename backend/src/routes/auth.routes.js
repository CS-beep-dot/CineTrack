import { Router } from "express";
import crypto from "crypto";
import { users } from "../data/store.js";
import { hashPassword, createToken } from "../utils/tokens.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.post("/register", (req, res) => {
  const { email, password, name } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "email and password are required" });
  }
  if (users.some((u) => u.email === email)) {
    return res.status(409).json({ error: "User already exists" });
  }
  const user = {
    id: crypto.randomUUID(),
    email,
    passwordHash: hashPassword(password),
    name: name || "Cinephile",
  };
  users.push(user);
  const token = createToken(user);
  res.status(201).json({ token, user: { id: user.id, email: user.email, name: user.name } });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  const user = users.find((u) => u.email === email);
  if (!user || user.passwordHash !== hashPassword(password || "")) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  const token = createToken(user);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
});

router.get("/me", requireAuth, (req, res) => {
  const { id, email, name } = req.user;
  res.json({ user: { id, email, name } });
});

export default router;
