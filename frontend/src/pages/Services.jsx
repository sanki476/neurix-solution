import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import MagneticButton from "@/components/site/MagneticButton";
import { SERVICES, VERTICAL_TEMPLATES, PROCESS_STEPS } from "@/lib/data";

export default function Services() {
  return (
    <div data-testid="page-services" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> Services</span>
      <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
        Everything you need to <span className="text-brand-gradient">design, ship and grow</span>.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-white/65">
        From a single landing page to a full SaaS platform — we cover the entire product lifecycle, end-to-end.
      </p>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
            className="group relative overflow-hidden rounded-2xl glass p-6 transition-all hover:-translate-y-1 hover:border-white/20"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
              <s.icon className="h-5 w-5 text-[#06b6d4]" />
            </div>
            <h3 className="font-display mt-5 text-xl font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{s.desc}</p>
            <div className="mt-5 inline-flex items-center gap-1 text-sm text-white/55">
              Included in all engagements <ArrowUpRight className="h-3.5 w-3.5" />
            </div>
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,#7c3aed_0%,transparent_60%)] opacity-0 blur-2xl transition-opacity group-hover:opacity-30" />
          </motion.div>
        ))}
      </div>

      <div className="mt-24">
        <SectionHeader
          eyebrow="Verticals"
          title={<>Pre-built playbooks for <span className="text-brand-gradient">your industry</span>.</>}
          sub="We've shipped enough sites in each category to know exactly what works."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {VERTICAL_TEMPLATES.map((v) => (
            <div key={v.title} className="glass rounded-2xl p-5 text-center">
              <v.icon className="mx-auto h-6 w-6 text-[#06b6d4]" />
              <div className="mt-3 text-sm font-medium text-white">{v.title}</div>
              <div className="mt-1 text-xs text-white/50">Website</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24">
        <SectionHeader eyebrow="How it works" title={<>A process designed to <span className="text-brand-gradient">remove friction</span>.</>} />
        <div className="mt-10 grid gap-4 md:grid-cols-5">
          {PROCESS_STEPS.map((p) => (
            <div key={p.n} className="glass rounded-2xl p-5">
              <div className="font-mono text-xs text-white/45">{p.n}</div>
              <p.icon className="mt-2 h-5 w-5 text-[#7c3aed]" />
              <div className="font-display mt-3 text-base font-semibold text-white">{p.title}</div>
              <div className="mt-1 text-xs text-white/55">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 glass-strong rounded-3xl p-10 md:p-14 text-center">
        <h3 className="font-display text-3xl font-semibold text-white md:text-4xl">Don't see your need listed?</h3>
        <p className="mx-auto mt-3 max-w-xl text-white/65">We've probably done it. Tell us about your project and we'll come back with a clear path.</p>
        <MagneticButton as={Link} to="/contact" className="btn-primary mt-7 text-base">
          Talk to us <ArrowRight className="h-4 w-4" />
        </MagneticButton>
      </div>
    </div>
  );
}
