import { motion } from "framer-motion";
import { INDUSTRIES } from "@/lib/data";

export default function Industries() {
  return (
    <div data-testid="page-industries" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> Industries</span>
      <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
        Deep expertise across <span className="text-brand-gradient">8+ industries</span>.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-white/65">
        We've shipped products across these verticals — bringing pattern recognition that saves you months of mistakes.
      </p>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((i, idx) => (
          <motion.div
            key={i.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (idx % 3) * 0.06 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="font-display text-xl font-semibold text-white">{i.name}</h3>
            <p className="mt-2 text-sm text-white/65">{i.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
