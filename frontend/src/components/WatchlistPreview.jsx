import { useEffect } from "react";
import { useDispatch } from "react-redux";
import useFetch from "../hooks/useFetch";
import { setWatchlistFromServer } from "../store/moviesSlice";

/**
 * Fetches /api/watchlist from the in-memory Express backend and
 * syncs the result into the Redux "movies" slice.
 */
export default function WatchlistPreview() {
  const dispatch = useDispatch();
  const { data, loading, error } = useFetch("/api/watchlist");

  useEffect(() => {
    if (data) dispatch(setWatchlistFromServer(data));
  }, [data, dispatch]);

  if (loading) return <p>Loading watchlist…</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {data?.map((item) => (
        <li key={item.id}>{item.title}</li>
      ))}
    </ul>
  );
}
