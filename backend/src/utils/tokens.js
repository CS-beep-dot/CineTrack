import crypto from "crypto";
import { users } from "../data/store.js";

/**
 * Tiny helpers — stand-ins for real auth/hashing. Good enough for a demo
 * in-memory backend, not for production.
 */
export function hashPassword(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

export function createToken(user) {
  // Mimics the shape the frontend already expects from src/lib/auth.js
  return `cinetrack.${Buffer.from(user.email).toString("base64")}.${Date.now()}`;
}

export function findUserByToken(token) {
  if (!token) return null;
  const email = Buffer.from(token.split(".")[1] || "", "base64").toString("utf-8");
  return users.find((u) => u.email === email) || null;
}
