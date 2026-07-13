# CineTrack

CineTrack is a movie & series tracker built with React and a lightweight Express backend.
Search for a title, save it to your watchlist, mark it watched, rate it, and keep track of
everything from a personal profile page.

## Project Structure

This is a two-package monorepo — a React frontend and an Express backend, kept fully separate:

```
cinetrack/
├── backend/                 # Express API, in-memory data store (no database, no disk writes)
│   ├── src/
│   │   ├── app.js             # express app assembly — middleware + route mounting
│   │   ├── data/
│   │   │   └── store.js       # the in-memory arrays: users, watchlist, reviews
│   │   ├── middleware/
│   │   │   └── requireAuth.js # auth guard, attaches req.user
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── search.routes.js
│   │   │   ├── watchlist.routes.js
│   │   │   └── reviews.routes.js
│   │   └── utils/
│   │       └── tokens.js      # password hashing + token create/lookup
│   ├── server.js               # thin entrypoint: createApp() + app.listen()
│   └── package.json
├── frontend/                 # React (Vite) single-page app
│   ├── src/
│   │   ├── app/
│   │   │   └── CineTrackApp.jsx   # root component: providers + router
│   │   ├── components/            # reusable, presentational components
│   │   │   └── __tests__/
│   │   ├── context/
│   │   │   └── ThemeContext.jsx   # light/dark theme via Context API
│   │   ├── data/
│   │   │   └── staffPicks.js      # hardcoded "Staff Picks" editorial content
│   │   ├── hooks/
│   │   │   ├── useFetch.js        # generic fetch hook (loading/error/abort handling)
│   │   │   └── useLocalStorage.js # sync state with localStorage
│   │   ├── lib/
│   │   │   ├── auth.js            # token storage helpers (calls the real backend)
│   │   │   └── movieApi.js        # TVMaze API calls + response normalization
│   │   ├── pages/                 # route-level views (Login, Dashboard, Profile)
│   │   ├── store/                 # Redux Toolkit store & slices
│   │   │   └── __tests__/
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── vercel.json               # deploys the frontend from this monorepo root
└── README.md
```

## Features

- **Authentication** — email/password login & registration, backed by the Express API
- **Dashboard** — a paginated "Discover" grid, live search, and your "Want to Watch" /
  "Watched" lists side by side
- **Staff Picks** — a curated row of classic titles shown before you search for anything
- **Search** — live search against the TVMaze API (proxied through the backend)
- **Watchlist & Ratings** — add/remove titles, 5-star rating on mark-as-watched
- **Profile page** — edit your name/email/bio and see stats (total logged, avg. rating, etc.)
- **Responsive UI** — mobile hamburger menu, light/dark theme toggle, footer pinned to the
  bottom of every page

## Tech Stack

| Layer         | Choice                                                          |
| ------------- | ---------------------------------------------------------------- |
| Frontend      | React 19 + Vite                                                  |
| Backend       | Node.js + Express (in-memory storage, no database)              |
| Routing       | React Router DOM                                                 |
| Global state  | Redux Toolkit (`movies`, `user`, `reviews` slices)               |
| Local/UI state| Context API (theme) + `useState`                                 |
| Forms         | React Hook Form                                                  |
| Styling       | Tailwind CSS v4                                                  |
| Animation     | Framer Motion                                                    |
| Data source   | [TVMaze API](https://www.tvmaze.com/api) (no API key required)   |
| Testing       | Vitest + React Testing Library                                   |

## Getting Started

Run the backend and frontend in two separate terminals.

**Terminal 1 — backend:**

```bash
cd backend
npm install
npm start          # http://localhost:4000
```

**Terminal 2 — frontend:**

```bash
cd frontend
npm install
npm run dev         # http://localhost:5173
```

The frontend's dev server proxies `/api/*` requests to the backend automatically (see
`frontend/vite.config.js`). No environment variables are required for local development.

To point the frontend at a deployed backend instead of your local one:

```bash
VITE_API_PROXY_TARGET=https://your-backend.example.com npm run dev
```

## Architecture Notes

- **Backend**: everything is stored in plain JS arrays in memory (`backend/src/data/store.js`) —
  restarting the server clears all data. There is no database and nothing is written to disk.
- **State management**: Redux Toolkit owns data that needs to persist and be shared across
  pages — the user profile, watchlist/watched lists, and reviews (synced to `localStorage`
  as a client-side cache). The theme, which is purely a UI concern, lives in a small Context
  provider instead, and local/ephemeral state (form inputs, modal visibility) uses `useState`.
- **Auth**: `POST /api/auth/register` and `POST /api/auth/login` issue a token that the
  frontend stores via `src/lib/auth.js`; `ProtectedRoute` redirects to `/login` when no valid
  token is present.
- **API layer**: all network calls are isolated in `src/lib/movieApi.js`, so components never
  call `fetch` directly for movie data — they use the `useFetch` hook with a URL built by
  `movieApi.js`.

## Deploying

- **Backend**: deploy `backend/` as its own service (Render, Railway, Fly.io, etc.) — it's a
  standard Express app with a `start` script.
- **Frontend**: deploy from the repo root on Vercel. `vercel.json` at the root builds only
  `frontend/` and rewrites `/api/*` requests to your deployed backend URL — update the
  `destination` in `vercel.json` to match.
