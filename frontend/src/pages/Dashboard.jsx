import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence } from "framer-motion";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Spinner from "../components/Spinner.jsx";
import MovieCard from "../components/MovieCard.jsx";
import StaffPickCard from "../components/StaffPickCard.jsx";
import Modal from "../components/Modal.jsx";
import StarRating from "../components/StarRating.jsx";
import PageTransition from "../components/PageTransition.jsx";

import { staffPicks } from "../data/staffPicks.js";

import useFetch from "../hooks/useFetch.js";
import { buildDiscoverUrl, buildSearchUrl, normalizeResults, normalizeShowList } from "../lib/movieApi.js";
import {
  fetchWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  markAsWatched,
} from "../store/moviesSlice.js";
import { submitReview } from "../store/reviewsSlice.js";

function EmptyState({ message }) {
  return (
    <div className="rounded-lg border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
      {message}
    </div>
  );
}

export default function Dashboard() {
  const dispatch = useDispatch();
  const { wantToWatch, watched } = useSelector((s) => s.movies);

  useEffect(() => {
    dispatch(fetchWatchlist());
  }, [dispatch]);

  const [term, setTerm] = useState("");
  const [query, setQuery] = useState("");
  const [rateTarget, setRateTarget] = useState(null);
  const [rating, setRating] = useState(0);
  const [saving, setSaving] = useState(false);
  const [reviewError, setReviewError] = useState("");

  const url = useMemo(() => buildSearchUrl(query), [query]);
  const { data, loading, error } = useFetch(url, { auto: Boolean(url) });
  const results = useMemo(() => normalizeResults(data), [data]);

  const ITEMS_PER_VIEW = 12;

  const [tvPage, setTvPage] = useState(0);
  const [chunkIndex, setChunkIndex] = useState(0);
  const [viewNumber, setViewNumber] = useState(1);

  const discoverUrl = useMemo(() => buildDiscoverUrl(tvPage), [tvPage]);
  const {
    data: discoverData,
    loading: discoverLoading,
    error: discoverError,
  } = useFetch(discoverUrl, { auto: !query });
  const discoverShows = useMemo(() => normalizeShowList(discoverData), [discoverData]);
  const totalChunks = Math.max(1, Math.ceil(discoverShows.length / ITEMS_PER_VIEW));
  const discoverResults = useMemo(
    () =>
      discoverShows.slice(
        chunkIndex * ITEMS_PER_VIEW,
        chunkIndex * ITEMS_PER_VIEW + ITEMS_PER_VIEW,
      ),
    [discoverShows, chunkIndex],
  );

  const isBrowsing = !query;
  const displayResults = isBrowsing ? discoverResults : results;
  const displayLoading = isBrowsing ? discoverLoading : loading;
  const displayError = isBrowsing ? discoverError : error;

  const isFirstPage = tvPage === 0 && chunkIndex === 0;

  const goToPrevPage = () => {
    if (chunkIndex > 0) {
      setChunkIndex((c) => c - 1);
    } else if (tvPage > 0) {
      setTvPage((p) => p - 1);
      setChunkIndex(0);
    } else {
      return;
    }
    setViewNumber((n) => Math.max(1, n - 1));
  };

  const goToNextPage = () => {
    if (chunkIndex + 1 < totalChunks) {
      setChunkIndex((c) => c + 1);
    } else {
      setTvPage((p) => p + 1);
      setChunkIndex(0);
    }
    setViewNumber((n) => n + 1);
  };


  const trackedMovieIds = useMemo(
    () => new Set([...wantToWatch, ...watched].map((m) => m.movieId)),
    [wantToWatch, watched],
  );

  const handleAdd = (movie) => {
    dispatch(
      addToWatchlist({
        movieId: movie.id,
        title: movie.title,
        year: movie.year,
        genre: movie.genre,
        poster: movie.poster,
        summary: movie.summary,
      }),
    );
  };

  const confirmWatched = async () => {
    if (!rateTarget) return;
    setSaving(true);
    setReviewError("");
    try {
      await dispatch(markAsWatched({ id: rateTarget.id, rating })).unwrap();
      await dispatch(submitReview({ movieId: rateTarget.movieId, rating })).unwrap();
      setRateTarget(null);
      setRating(0);
    } catch (err) {
      setReviewError(err.message || "Couldn't save your rating. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageTransition>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
          <section className="mb-10">
            <h2 className="heading-track mb-4 text-lg">Trending Picks</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {staffPicks.map((pick) => (
                <StaffPickCard key={pick.id} pick={pick} />
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.6fr_1fr]">
            <section>
              <h2 className="heading-track mb-4 text-lg">{isBrowsing ? "Discover" : "Results"}</h2>
              <SearchBar value={term} onChange={setTerm} onSubmit={() => setQuery(term)} />

              <div className="mt-6">
                {displayLoading && <Spinner label={isBrowsing ? "Loading picks" : "Searching"} />}
                {displayError && !displayLoading && (
                  <EmptyState
                    message={`Couldn't load results: ${displayError}. Please try again.`}
                  />
                )}
                {!displayLoading && !displayError && !isBrowsing && displayResults.length === 0 && (
                  <EmptyState message={`No results for "${query}".`} />
                )}

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                  <AnimatePresence>
                    {!displayLoading &&
                      displayResults.map((movie) => {
                        const tracked = trackedMovieIds.has(movie.id);
                        return (
                          <MovieCard key={movie.id} movie={movie}>
                            {tracked ? (
                              <span className="block w-full rounded-lg border border-border py-2 text-center text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                                In your lists
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleAdd(movie)}
                                className="w-full rounded-lg bg-brand py-2 text-[11px] font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-brand-hover"
                              >
                                + Watchlist
                              </button>
                            )}
                          </MovieCard>
                        );
                      })}
                  </AnimatePresence>
                </div>

                {isBrowsing && (
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={goToPrevPage}
                      disabled={isFirstPage || displayLoading}
                      className="rounded-full border border-border px-4 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      ← Prev
                    </button>
                    <span className="text-xs text-muted-foreground">Page {viewNumber}</span>
                    <button
                      type="button"
                      onClick={goToNextPage}
                      disabled={displayLoading}
                      className="rounded-full border border-border px-4 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* RIGHT: Personal lists */}
            <aside className="space-y-8">
              <div>
                <h2 className="heading-track mb-4 text-lg">
                  Want to Watch <span className="text-brand">({wantToWatch.length})</span>
                </h2>
                {wantToWatch.length === 0 ? (
                  <EmptyState message="Your watchlist is empty." />
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <AnimatePresence>
                      {wantToWatch.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} badge="Pending">
                          <div className="flex flex-col gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setRateTarget(movie);
                                setRating(0);
                              }}
                              className="w-full rounded-lg bg-brand py-2 text-[11px] font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-brand-hover"
                            >
                              ✓ Watched
                            </button>
                            <button
                              type="button"
                              onClick={() => dispatch(removeFromWatchlist(movie.id))}
                              className="w-full rounded-lg border border-border py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
                            >
                              Remove
                            </button>
                          </div>
                        </MovieCard>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              <div>
                <h2 className="heading-track mb-4 text-lg">
                  Watched <span className="text-brand">({watched.length})</span>
                </h2>
                {watched.length === 0 ? (
                  <EmptyState message="Nothing marked as watched yet." />
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <AnimatePresence>
                      {watched.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} badge="Watched">
                          <button
                            type="button"
                            onClick={() => dispatch(removeFromWatchlist(movie.id))}
                            className="w-full rounded-lg border border-border py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
                          >
                            Remove
                          </button>
                        </MovieCard>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </main>
        <Footer />

        <Modal
          open={Boolean(rateTarget)}
          onClose={() => !saving && setRateTarget(null)}
          title="Rate this title"
        >
          <p className="mb-4 text-sm text-muted-foreground">
            How would you rate{" "}
            <span className="font-semibold text-foreground">{rateTarget?.title}</span>?
          </p>
          <div className="mb-6 flex justify-center">
            <StarRating value={rating} onChange={setRating} size="text-4xl" />
          </div>
          {reviewError && <p className="mb-4 text-xs font-medium text-brand">{reviewError}</p>}
          <div className="flex gap-3">
            <button
              type="button"
              disabled={saving}
              onClick={() => setRateTarget(null)}
              className="flex-1 rounded-lg border border-border py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={rating === 0 || saving}
              onClick={confirmWatched}
              className="flex-1 rounded-lg bg-brand py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-brand-hover disabled:opacity-50"
            >
              {saving ? "Logging…" : "Save Review"}
            </button>
          </div>
        </Modal>
      </div>
    </PageTransition>
  );
}