import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Generic data-fetching hook with loading and error states.
 * Aborts stale requests to avoid race conditions on rapid searches.
 */
export default function useFetch(url, { auto = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const controllerRef = useRef(null);

  const run = useCallback(async () => {
    if (!url) return;
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      if (err.name !== "AbortError") setError(err.message || "Something went wrong");
    } finally {
      if (controllerRef.current === controller) setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    if (auto) run();
    return () => controllerRef.current?.abort();
  }, [auto, run]);

  return { data, loading, error, refetch: run };
}
