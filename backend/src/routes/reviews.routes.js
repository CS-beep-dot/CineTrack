import { Router } from "express";
import crypto from "crypto";
import { reviews } from "../data/store.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.use(requireAuth);

router.get("/", (req, res) => {
  const { movieId } = req.query;
  let mine = reviews.filter((r) => r.userId === req.user.id);
  if (movieId) mine = mine.filter((r) => r.movieId === String(movieId));
  res.json(mine);
});

router.post("/", (req, res) => {
  const { movieId, rating, text } = req.body || {};
  if (!movieId || rating == null) {
    return res.status(400).json({ error: "movieId and rating are required" });
  }

  const entry = {
    id: crypto.randomUUID(),
    userId: req.user.id,
    movieId: String(movieId),
    rating: Number(rating),
    text: text || "",
    createdAt: new Date().toISOString(),
  };
  reviews.push(entry);
  res.status(201).json(entry);
});

export default router;
