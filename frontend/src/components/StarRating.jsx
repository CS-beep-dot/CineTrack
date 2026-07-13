import { useState } from "react";

/**
 * Reusable star rating control.
 * Controlled when `value` + `onChange` provided; read-only when `readOnly`.
 */
export default function StarRating({ value = 0, onChange, readOnly = false, size = "text-2xl" }) {
  const [hover, setHover] = useState(0);
  const active = hover || value;

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => !readOnly && setHover(star)}
          onMouseLeave={() => !readOnly && setHover(0)}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
          className={`${size} leading-none transition-transform ${
            readOnly ? "cursor-default" : "cursor-pointer hover:scale-110"
          } ${star <= active ? "text-brand" : "text-muted-foreground/40"}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
