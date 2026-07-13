import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getToken } from "../lib/auth.js";

function authHeaders() {
  return { Authorization: `Bearer ${getToken()}` };
}

export const fetchWatchlist = createAsyncThunk("movies/fetchWatchlist", async () => {
  const res = await fetch("/api/watchlist", { headers: authHeaders() });
  if (!res.ok) throw new Error("Failed to load watchlist");
  return res.json();
});

export const addToWatchlist = createAsyncThunk("movies/addToWatchlist", async (movie) => {
  const res = await fetch("/api/watchlist", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(movie),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || "Failed to add");
  return body;
});

export const removeFromWatchlist = createAsyncThunk("movies/removeFromWatchlist", async (entryId) => {
  const res = await fetch(`/api/watchlist/${entryId}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error("Failed to remove");
  return entryId;
});

export const markAsWatched = createAsyncThunk("movies/markAsWatched", async ({ id, rating }) => {
  const res = await fetch(`/api/watchlist/${id}/watched`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ rating }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || "Failed to update");
  return body;
});

const moviesSlice = createSlice({
  name: "movies",
  initialState: { wantToWatch: [], watched: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWatchlist.fulfilled, (state, action) => {
        state.wantToWatch = action.payload.filter((m) => m.status === "want");
        state.watched = action.payload.filter((m) => m.status === "watched");
      })
      .addCase(addToWatchlist.fulfilled, (state, action) => {
        state.wantToWatch.push(action.payload);
      })
      .addCase(removeFromWatchlist.fulfilled, (state, action) => {
        state.wantToWatch = state.wantToWatch.filter((m) => m.id !== action.payload);
        state.watched = state.watched.filter((m) => m.id !== action.payload);
      })
      .addCase(markAsWatched.fulfilled, (state, action) => {
        state.wantToWatch = state.wantToWatch.filter((m) => m.id !== action.payload.id);
        state.watched.push(action.payload);
      })
      .addMatcher(
        (a) => a.type.startsWith("movies/") && a.type.endsWith("/rejected"),
        (state, action) => { state.error = action.error.message; },
      );
  },
});

export default moviesSlice.reducer;