import { findUserByToken } from "../utils/tokens.js";

/**
 * Requires a valid Bearer token, attaches the matching user to req.user.
 * Used by every route that reads/writes data scoped to "the current user"
 * (watchlist, reviews, /auth/me).
 */
export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.replace("Bearer ", "");
  const user = findUserByToken(token);
  if (!user) return res.status(401).json({ error: "Not authenticated" });
  req.user = user;
  next();
}
