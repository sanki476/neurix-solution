import { motion } from "framer-motion";
import { TECHNOLOGIES } from "@/lib/data";

export default function Technologies() {
  return (
    <div data-testid="page-technologies" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> Stack</span>
      <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
        The tools we use to <span className="text-brand-gradient">ship faster</span>.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-white/65">
        We're stack-agnostic — but these are the tools we reach for first because they help us ship reliable software faster.
      </p>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {TECHNOLOGIES.map((t, i) => (
          <motion.div
            key={t.group}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
                <t.icon className="h-4.5 w-4.5 text-[#06b6d4]" />
              </div>
              <h3 className="font-display text-lg font-semibold text-white">{t.group}</h3>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {t.items.map((x) => (
                <span key={x} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-mono text-white/70">{x}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
