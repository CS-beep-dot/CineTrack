import { createApp } from "./src/app.js";

const app = createApp();
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`CineTrack in-memory API listening on http://localhost:${PORT}`);
});
