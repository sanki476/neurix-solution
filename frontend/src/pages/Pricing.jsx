import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { PRICING } from "@/lib/data";
import MagneticButton from "@/components/site/MagneticButton";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const factor = yearly ? 0.8 : 1; // 20% off when yearly

  return (
    <div data-testid="page-pricing" className="container-x section-y">
      <div className="text-center">
        <span className="chip mx-auto font-mono uppercase tracking-[0.18em]"><Sparkles className="h-3.5 w-3.5 text-[#06b6d4]" /> Pricing</span>
        <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
          Simple, <span className="text-brand-gradient">transparent pricing</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/65">
          Fixed-scope projects or ongoing retainers — choose what fits and we'll customise from there.
        </p>

        <div className="mx-auto mt-9 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 text-sm">
          <button
            data-testid="pricing-toggle-monthly"
            onClick={() => setYearly(false)}
            className={`rounded-full px-4 py-1.5 transition-all ${!yearly ? "bg-white text-black" : "text-white/70"}`}
          >
            One-off
          </button>
          <button
            data-testid="pricing-toggle-yearly"
            onClick={() => setYearly(true)}
            className={`rounded-full px-4 py-1.5 transition-all ${yearly ? "bg-white text-black" : "text-white/70"}`}
          >
            Annual retainer
            <span className="ml-2 rounded-full bg-[#7c3aed]/30 px-2 py-0.5 text-[10px] font-mono text-white">−20%</span>
          </button>
        </div>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {PRICING.monthly.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            data-testid={`pricing-card-${t.name.toLowerCase()}`}
            className={`relative rounded-3xl p-7 ${t.highlight ? "ring-brand bg-[linear-gradient(180deg,rgba(124,58,237,0.12),rgba(6,182,212,0.04))]" : "glass"}`}
          >
            {t.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 chip font-mono text-[10px]">MOST POPULAR</span>
            )}
            <h3 className="font-display text-xl font-semibold text-white">{t.name}</h3>
            <p className="mt-1.5 text-sm text-white/55">{t.tagline}</p>
            <div className="mt-5">
              {t.price ? (
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-4xl font-semibold text-white">${Math.round(t.price * factor).toLocaleString()}</span>
                  <span className="text-sm text-white/50">{yearly ? "/ month" : "/ project"}</span>
                </div>
              ) : (
                <div className="font-display text-3xl text-white">Custom</div>
              )}
            </div>
            <ul className="mt-6 space-y-2.5">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-white/70">
                  <Check className="mt-0.5 h-4 w-4 text-[#06b6d4]" /> {f}
                </li>
              ))}
            </ul>
            <MagneticButton
              as={Link}
              to="/contact"
              className={`mt-7 flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-medium ${t.highlight ? "bg-white text-black" : "border border-white/15 text-white hover:bg-white/[0.06]"}`}
            >
              {t.cta} <ArrowRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-center text-sm text-white/55">
        All prices in USD. International invoicing supported. <Link className="underline-grow ml-1" to="/faq">See FAQ →</Link>
      </div>
    </div>
  );
}
