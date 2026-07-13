/**
 * In-memory "database" — plain JS arrays, reset whenever the server
 * restarts. Nothing here is written to disk.
 *
 * Every route module imports these same arrays, so they all read/write
 * the same in-memory state.
 */
export const users = [];
export const watchlist = [];
export const reviews = [];
