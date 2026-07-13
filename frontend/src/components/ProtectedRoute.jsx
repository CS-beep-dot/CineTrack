import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getToken, clearToken } from "../lib/auth.js";

export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState(getToken() ? "checking" : "unauthenticated");

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    fetch("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        if (!res.ok) {
          clearToken();
          setStatus("unauthenticated");
        } else {
          setStatus("authenticated");
        }
      })
      .catch(() => setStatus("authenticated"));
  }, []);

  if (status === "checking") return null;
  if (status === "unauthenticated") return <Navigate to="/login" replace />;
  return children;
}