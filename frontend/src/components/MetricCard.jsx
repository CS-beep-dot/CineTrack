import { motion } from "framer-motion";

export default function MetricCard({ label, value, accent = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border p-6 shadow-sm ${
        accent ? "border-brand bg-brand/10" : "border-border bg-card"
      }`}
    >
      <p className="heading-track text-[11px] text-muted-foreground">{label}</p>
      <p className={`mt-3 text-4xl font-extrabold ${accent ? "text-brand" : "text-foreground"}`}>
        {value}
      </p>
    </motion.div>
  );
}
