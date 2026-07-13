import { motion } from "framer-motion";
import StarRating from "./StarRating.jsx";


export default function MovieCard({ movie, badge, children }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-muted">
        {movie.poster ? (
          <img
            src={movie.poster}
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <span className="heading-track text-xs">No Image</span>
          </div>
        )}
        {badge && (
          <span className="absolute left-2 top-2 rounded-md bg-brand px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3">
        <h3 className="line-clamp-1 text-sm font-bold" title={movie.title}>
          {movie.title}
        </h3>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{movie.year}</span>
          <span className="line-clamp-1 max-w-[55%] text-right">{movie.genre}</span>
        </div>

        {typeof movie.rating === "number" && !movie.watchedAt && (
          <p className="text-xs text-muted-foreground">TVMaze score: {movie.rating}</p>
        )}
        {movie.watchedAt && <StarRating value={movie.rating || 0} readOnly size="text-base" />}

        <div className="mt-auto pt-2">{children}</div>
      </div>
    </motion.div>
  );
}
