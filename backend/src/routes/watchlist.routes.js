import { Router } from "express";
import crypto from "crypto";
import { watchlist } from "../data/store.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

// Every route below requires auth — one person's list can't be read or
// mutated by another.
router.use(requireAuth);

router.get("/", (req, res) => {
  const mine = watchlist.filter((entry) => entry.userId === req.user.id);
  res.json(mine);
});

router.post("/", (req, res) => {
  const { movieId, title, year, genre, poster, summary } = req.body || {};
  if (!movieId || !title) {
    return res.status(400).json({ error: "movieId and title are required" });
  }

  const alreadyTracked = watchlist.some(
    (entry) => entry.userId === req.user.id && entry.movieId === String(movieId),
  );
  if (alreadyTracked) {
    return res.status(409).json({ error: "This title is already in your watchlist" });
  }

  const entry = {
    id: crypto.randomUUID(),
    userId: req.user.id,
    movieId: String(movieId),
    title,
    year,
    genre,
    poster,
    summary,
    status: "want",
    rating: null,
    addedAt: new Date().toISOString(),
  };
  watchlist.push(entry);
  res.status(201).json(entry);
});

router.patch("/:id/watched", (req, res) => {
  const { rating } = req.body || {};
  if (rating == null) {
    return res.status(400).json({ error: "rating is required" });
  }

  const entry = watchlist.find(
    (item) => item.id === req.params.id && item.userId === req.user.id,
  );
  if (!entry) return res.status(404).json({ error: "Not found" });

  entry.status = "watched";
  entry.rating = Number(rating);
  entry.watchedAt = new Date().toISOString();
  res.json(entry);
});

router.delete("/:id", (req, res) => {
  const index = watchlist.findIndex(
    (item) => item.id === req.params.id && item.userId === req.user.id,
  );
  if (index === -1) return res.status(404).json({ error: "Not found" });
  const [removed] = watchlist.splice(index, 1);
  res.json(removed);
});

export default router;
