import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from "@/lib/data";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const items = useMemo(
    () => (filter === "All" ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === filter)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filter]
  );

  return (
    <div data-testid="page-portfolio" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> Portfolio</span>
      <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
        Real work. <span className="text-brand-gradient">Real outcomes</span>.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-white/65">
        A selection of recent projects across SaaS, e-commerce, branded sites and AI.
      </p>

      <div className="mt-12 flex flex-wrap items-center gap-2">
        {PORTFOLIO_CATEGORIES.map((c) => (
          <button
            key={c}
            data-testid={`portfolio-filter-${c.toLowerCase().replace(/[^a-z]/g, "-")}`}
            onClick={() => setFilter(c)}
            className={`rounded-full px-4 py-2 text-sm transition-all ${
              filter === c
                ? "bg-white text-black"
                : "border border-white/10 bg-white/[0.02] text-white/75 hover:border-white/25 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((p) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]"
              data-testid={`portfolio-card-${p.id}`}
            >
              <div className="aspect-[5/4] overflow-hidden">
                <img src={p.cover} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="chip">{p.category}</span>
                  <div className="flex items-center gap-2 text-white/55">
                    <a href={p.live} aria-label="Live preview" className="rounded-full border border-white/10 p-1.5 hover:text-white"><ExternalLink className="h-3.5 w-3.5" /></a>
                    <a href={p.code} aria-label="Source code" className="rounded-full border border-white/10 p-1.5 hover:text-white"><Github className="h-3.5 w-3.5" /></a>
                  </div>
                </div>
                <h3 className="font-display mt-3 text-lg font-semibold text-white">{p.title}</h3>
                {p.location && (
                  <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-white/40">{p.location}</p>
                )}
                <p className="mt-1.5 text-sm text-white/55">{p.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] font-mono text-white/65">{t}</span>
                  ))}
                </div>
              </div>
              <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-black/55 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
