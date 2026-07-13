import { Router } from "express";

const router = Router();

// Proxies TVMaze — replaces src/lib/movieApi.js's old client-side fetch.
router.get("/", async (req, res) => {
  const query = (req.query.q || "").trim();
  if (!query) return res.json([]);

  try {
    const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`TVMaze responded ${response.status}`);
    const rawResults = await response.json();

    const results = rawResults
      .map(({ show }) => show)
      .filter(Boolean)
      .map((show) => ({
        id: String(show.id),
        title: show.name,
        year: show.premiered ? show.premiered.slice(0, 4) : "—",
        genre: show.genres?.length ? show.genres.join(", ") : "Uncategorized",
        rating: show.rating?.average ?? null,
        poster: show.image?.medium || show.image?.original || null,
        summary: show.summary ? show.summary.replace(/<[^>]+>/g, "") : "No synopsis available.",
      }));

    res.json(results);
  } catch (err) {
    res.status(502).json({ error: "Failed to fetch from TVMaze", details: err.message });
  }
});

export default router;
