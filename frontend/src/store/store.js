import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "./moviesSlice.js";
import userReducer from "./userSlice.js";
import reviewsReducer from "./reviewsSlice.js";

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    user: userReducer,
    reviews: reviewsReducer,
  },
});