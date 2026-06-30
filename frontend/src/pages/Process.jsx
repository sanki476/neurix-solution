import { motion } from "framer-motion";
import SectionHeader from "@/components/site/SectionHeader";
import { PROCESS_STEPS } from "@/lib/data";

export default function Process() {
  return (
    <div data-testid="page-process" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> Process</span>
      <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
        From kickoff to launch — <span className="text-brand-gradient">no surprises</span>.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-white/65">
        Five clear phases. Weekly demos. Working software early. Here's exactly what to expect.
      </p>

      <div className="relative mt-16">
        <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-white/15 to-transparent md:block" />
        <div className="space-y-6">
          {PROCESS_STEPS.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative flex gap-6 md:pl-16"
            >
              <div className="absolute left-0 hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-[linear-gradient(135deg,#2563eb,#7c3aed_60%,#06b6d4)] font-mono text-sm font-medium text-white md:flex">
                {p.n}
              </div>
              <div className="glass w-full rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <p.icon className="h-4 w-4 text-[#06b6d4]" />
                  <span className="font-mono text-xs text-white/50 md:hidden">{p.n}</span>
                </div>
                <h3 className="font-display mt-2 text-2xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-white/65">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
