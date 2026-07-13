
const BASE_URL = "https://api.tvmaze.com";

export function buildSearchUrl(query) {
  if (!query || !query.trim()) return null;
  return `/api/search?q=${encodeURIComponent(query.trim())}`;
}

export function buildDiscoverUrl(page) {
  return `${BASE_URL}/shows?page=${page}`;
}

function normalizeShow(show) {
  if (!show) return null;
  return {
    id: String(show.id),
    title: show.name,
    year: show.premiered ? show.premiered.slice(0, 4) : "—",
    genre: show.genres?.length ? show.genres.join(", ") : "Uncategorized",
    rating: show.rating?.average ?? null,
    poster: show.image?.medium || show.image?.original || null,
    summary: show.summary ? show.summary.replace(/<[^>]+>/g, "") : "No synopsis available.",
  };
}

export function normalizeResults(rawResults) {
  if (!Array.isArray(rawResults)) return [];
  if (rawResults[0] && "title" in rawResults[0]) return rawResults;
  return rawResults.map(({ show }) => show).filter(Boolean).map(normalizeShow);
}

export function normalizeShowList(rawShows) {
  if (!Array.isArray(rawShows)) return [];
  return rawShows.map(normalizeShow).filter(Boolean);
}

export function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


export function postReview(payload) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ok: true,
        status: 201,
        data: { ...payload, loggedAt: new Date().toISOString(), reviewId: crypto.randomUUID() },
      });
    }, 700);
  });
}