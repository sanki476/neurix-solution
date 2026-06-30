import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/lib/data";

export default function CaseStudies() {
  return (
    <div data-testid="page-case-studies" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> Case studies</span>
      <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
        Outcomes, <span className="text-brand-gradient">not just outputs</span>.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-white/65">
        A few deep-dives into the work — what we shipped, why, and the numbers that moved.
      </p>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {CASE_STUDIES.map((c, i) => (
          <motion.article
            key={c.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group glass rounded-2xl p-7"
          >
            <div className="flex items-center gap-3 text-xs text-white/50">
              <span className="font-mono">{c.client}</span>
              <span>·</span>
              <span>{c.industry}</span>
            </div>
            <h3 className="font-display mt-3 text-2xl font-semibold text-white">{c.title}</h3>
            <p className="mt-3 text-white/65">{c.summary}</p>
            <div className="mt-6 flex items-center justify-between">
              <span className="chip">{c.metric}</span>
              <Link to="/contact" className="inline-flex items-center gap-1 text-sm text-white/70 underline-grow">
                Discuss yours <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
