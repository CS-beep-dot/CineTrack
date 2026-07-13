import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "cinetrack_user";

function loadUser() {
  const fallback = { name: "Cinephile", email: "", bio: "Lover of great stories on screen." };
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

const userSlice = createSlice({
  name: "user",
  initialState: loadUser(),
  reducers: {
    updateProfile: (state, action) => {
      const next = { ...state, ...action.payload };
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      }
      return next;
    },
  },
});

export const { updateProfile } = userSlice.actions;
export default userSlice.reducer;
