import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import MagneticButton from "@/components/site/MagneticButton";
import { SITE, TEAM, FEATURES } from "@/lib/data";

export default function About() {
  return (
    <div data-testid="page-about" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> About</span>
      <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
        A small studio with <span className="text-brand-gradient">senior taste</span> and shipping speed.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-white/65">
        We started {SITE.name} in {SITE.location.city} to build the kind of digital products we always wanted to ship —
        beautifully designed, deeply engineered, and obsessed with results. Founders {SITE.founder} and {SITE.cofounder}
        lead every engagement personally. Headquartered in India · {SITE.location.reach}.
      </p>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-7">
          <h3 className="font-display text-xl font-semibold text-white">Our mission</h3>
          <p className="mt-3 text-white/65">
            Help ambitious teams ship world-class digital products — without the agency theatre,
            handoffs and surprises. Senior engineers, transparent process, real outcomes.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-7">
          <h3 className="font-display text-xl font-semibold text-white">How we work</h3>
          <p className="mt-3 text-white/65">
            Async-first, weekly demos, working software early. We treat your roadmap like our own —
            and your data like a shareholder report.
          </p>
        </motion.div>
      </div>

      <div className="mt-20">
        <SectionHeader eyebrow="Team" title={<>The people who'll be <span className="text-brand-gradient">in your Slack</span>.</>} />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((t) => (
            <div key={t.name} className="glass rounded-2xl p-5">
              <img src={t.avatar} alt={t.name} className="h-20 w-20 rounded-2xl object-cover" />
              <h4 className="font-display mt-4 text-lg font-semibold text-white">{t.name}</h4>
              <div className="text-xs text-white/50">{t.role}</div>
              <p className="mt-2 text-sm text-white/65">{t.bio}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <SectionHeader eyebrow="Principles" title={<>What we <span className="text-brand-gradient">won't compromise</span> on.</>} />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="glass rounded-2xl p-6">
              <f.icon className="h-5 w-5 text-[#7c3aed]" />
              <h4 className="font-display mt-4 text-base font-semibold text-white">{f.title}</h4>
              <p className="mt-1.5 text-sm text-white/60">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 glass-strong rounded-3xl p-10 md:p-14 text-center">
        <h3 className="font-display text-3xl font-semibold text-white md:text-4xl">Want to work with us?</h3>
        <p className="mx-auto mt-3 max-w-xl text-white/65">We take on a small number of engagements each quarter. Tell us about your idea.</p>
        <MagneticButton as={Link} to="/contact" className="btn-primary mt-7 text-base">
          Start a project <ArrowRight className="h-4 w-4" />
        </MagneticButton>
      </div>
    </div>
  );
}
