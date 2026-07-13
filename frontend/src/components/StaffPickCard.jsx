import { motion } from "framer-motion";


export default function StaffPickCard({ pick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="group relative flex h-72 flex-col justify-end overflow-hidden rounded-xl p-5 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-lg"
    >
      {pick.poster && (
        <img
          src={pick.poster}
          alt={pick.title}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      )}
      <div className={`absolute inset-0 bg-gradient-to-t ${pick.gradient} opacity-80`} />

      <span className="relative z-10 self-end rounded-md bg-black/30 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
        Staff Pick
      </span>
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-white">{pick.title}</h3>
        <div className="mt-1 flex items-center gap-2 text-sm text-white/70">
          <span>{pick.year}</span>
          <span>•</span>
          <span>{pick.genre}</span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-white/80">{pick.tagline}</p>
      </div>
    </motion.div>
  );
}