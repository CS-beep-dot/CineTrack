import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import searchRoutes from "./routes/search.routes.js";
import watchlistRoutes from "./routes/watchlist.routes.js";
import reviewsRoutes from "./routes/reviews.routes.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/api/auth", authRoutes);
  app.use("/api/search", searchRoutes);
  app.use("/api/watchlist", watchlistRoutes);
  app.use("/api/reviews", reviewsRoutes);

  return app;
}
