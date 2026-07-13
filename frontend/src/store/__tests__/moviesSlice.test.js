import { describe, it, expect } from "vitest";
import reducer, {
  addToWatchlist,
  markAsWatched,
  removeFromWatchlist,
} from "../moviesSlice.js";

const base = { wantToWatch: [], watched: [] };
const movie = { id: "1", title: "Inception", year: "2010" };

describe("moviesSlice", () => {
  it("adds a movie to the watchlist", () => {
    const state = reducer(base, addToWatchlist(movie));
    expect(state.wantToWatch).toHaveLength(1);
    expect(state.wantToWatch[0].title).toBe("Inception");
  });

  it("does not add duplicates", () => {
    let state = reducer(base, addToWatchlist(movie));
    state = reducer(state, addToWatchlist(movie));
    expect(state.wantToWatch).toHaveLength(1);
  });

  it("moves a movie from watchlist to watched with a rating", () => {
    const withMovie = reducer(base, addToWatchlist(movie));
    const state = reducer(withMovie, markAsWatched({ id: "1", rating: 5 }));
    expect(state.wantToWatch).toHaveLength(0);
    expect(state.watched).toHaveLength(1);
    expect(state.watched[0].rating).toBe(5);
  });

  it("removes a movie from the watchlist", () => {
    const withMovie = reducer(base, addToWatchlist(movie));
    const state = reducer(withMovie, removeFromWatchlist("1"));
    expect(state.wantToWatch).toHaveLength(0);
  });
});
