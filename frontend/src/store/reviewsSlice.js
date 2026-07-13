import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getToken } from "../lib/auth.js";

function authHeaders() {
  return { Authorization: `Bearer ${getToken()}` };
}

export const fetchReviews = createAsyncThunk("reviews/fetch", async () => {
  const res = await fetch("/api/reviews", { headers: authHeaders() });
  if (!res.ok) throw new Error("Failed to load reviews");
  return res.json();
});

export const submitReview = createAsyncThunk("reviews/submit", async ({ movieId, rating, text }) => {
  const res = await fetch("/api/reviews", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ movieId, rating, text }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || "Failed to submit review");
  return body;
});

const reviewsSlice = createSlice({
  name: "reviews",
  initialState: { items: [], error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviews.fulfilled, (state, action) => { state.items = action.payload; })
      .addCase(submitReview.fulfilled, (state, action) => { state.items.push(action.payload); })
      .addCase(submitReview.rejected, (state, action) => { state.error = action.error.message; });
  },
});

export default reviewsSlice.reducer;