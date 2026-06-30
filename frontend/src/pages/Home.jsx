import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles, Star, Check } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import MagneticButton from "@/components/site/MagneticButton";
import StatCounter from "@/components/site/StatCounter";
import {
  SERVICES, FEATURES, PROCESS_STEPS, TECHNOLOGIES, PORTFOLIO, TESTIMONIALS,
  TRUSTED_BY, FAQS, PRICING, SITE,
} from "@/lib/data";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6 },
};

export default function Home() {
  return (
    <div data-testid="page-home">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="container-x relative pt-12 md:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl text-center"
          >
            <span className="chip mx-auto">
              <Sparkles className="h-3.5 w-3.5 text-[#06b6d4]" />
              <span className="font-mono uppercase tracking-[0.18em]">AI-powered software studio</span>
            </span>
            <h1 className="font-display mt-7 text-5xl font-semibold leading-[1.02] tracking-tight text-white md:text-7xl lg:text-[88px]">
              We design, engineer & automate{" "}
              <span className="text-gradient">premium digital products</span>.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/65 md:text-xl">
              {SITE.name} is a senior team building websites, SaaS, e‑commerce and AI automation for
              ambitious companies — shipped fast, engineered to last.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton as={Link} to="/contact" data-testid="hero-cta-primary" className="btn-primary text-base">
                Start a project <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton as={Link} to="/portfolio" data-testid="hero-cta-secondary" className="btn-ghost text-base">
                See our work <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>

            <div className="mt-7 flex items-center justify-center gap-2 text-sm text-white/55">
              <div className="flex -space-x-2">
                {[15, 33, 44, 51].map((i) => (
                  <img key={i} src={`https://i.pravatar.cc/40?img=${i}`} alt="" className="h-7 w-7 rounded-full border border-white/20" />
                ))}
              </div>
              <div className="flex items-center gap-1 text-yellow-300">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <span>Rated 5.0 by 80+ founders & teams</span>
            </div>
          </motion.div>

          {/* Hero showcase card */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto mt-16 max-w-6xl"
          >
            <div className="ring-brand glass-strong relative overflow-hidden rounded-3xl p-2">
              <div className="relative overflow-hidden rounded-2xl noise">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80&auto=format&fit=crop"
                  alt="Dashboard preview"
                  className="h-[320px] w-full object-cover md:h-[460px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />
              </div>
            </div>
            <div className="pointer-events-none absolute -bottom-6 left-1/2 -z-10 h-24 w-3/4 -translate-x-1/2 rounded-full bg-[#7c3aed]/40 blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* ── Trusted by marquee ───────────────────────────────── */}
      <section className="relative mt-20" data-testid="trusted-section">
        <div className="container-x">
          <p className="text-center text-xs font-medium uppercase tracking-[0.24em] text-white/40">
            Trusted by teams shipping the future
          </p>
          <div className="mt-6 overflow-hidden">
            <div className="marquee-track flex w-max items-center gap-14 whitespace-nowrap">
              {[...TRUSTED_BY, ...TRUSTED_BY].map((t, i) => (
                <span key={i} className="font-display text-2xl text-white/35">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────── */}
      <section id="services" className="section-y" data-testid="services-section">
        <div className="container-x">
          <SectionHeader
            eyebrow="What we do"
            title={<>Services engineered for <span className="text-brand-gradient">growth</span>.</>}
            sub="End-to-end design, engineering and AI automation — built around your business goals, not ours."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.slug}
                {...fadeUp}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group relative overflow-hidden rounded-2xl glass p-6 transition-all hover:-translate-y-1 hover:border-white/20"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
                  <s.icon className="h-5 w-5 text-[#06b6d4]" />
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{s.desc}</p>
                <Link to="/services" className="mt-5 inline-flex items-center gap-1 text-sm text-white/70 underline-grow">
                  Learn more <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,#7c3aed_0%,transparent_60%)] opacity-0 blur-2xl transition-opacity group-hover:opacity-30" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why choose us ────────────────────────────────────── */}
      <section className="section-y" data-testid="features-section">
        <div className="container-x">
          <div className="grid items-start gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionHeader
                eyebrow="Why Neurix"
                title={<>A senior team that ships, <span className="text-brand-gradient">measurably</span>.</>}
                sub="No juniors hidden behind a slide deck. Every engagement is led end-to-end by people who've shipped at scale."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                {["No agency theatre", "Weekly demos", "Production from day 1", "Async-first"].map((c) => (
                  <span key={c} className="chip">{c}</span>
                ))}
              </div>
            </div>
            <div className="md:col-span-7 grid gap-4 sm:grid-cols-2">
              {FEATURES.map((f, i) => (
                <motion.div key={f.title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }} className="glass rounded-2xl p-6">
                  <f.icon className="h-5 w-5 text-[#7c3aed]" />
                  <h4 className="font-display mt-4 text-lg font-semibold text-white">{f.title}</h4>
                  <p className="mt-1.5 text-sm text-white/60">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Technologies ─────────────────────────────────────── */}
      <section className="section-y" data-testid="tech-section">
        <div className="container-x">
          <SectionHeader
            eyebrow="Stack"
            title={<>A modern stack, <span className="text-brand-gradient">battle-tested</span>.</>}
            sub="We choose tools that maximise speed, reliability and DX — and skip what doesn't."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TECHNOLOGIES.map((t, i) => (
              <motion.div key={t.group} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.06 }} className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
                    <t.icon className="h-4.5 w-4.5 text-[#06b6d4]" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{t.group}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {t.items.map((x) => (
                    <span key={x} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-mono text-white/70">{x}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section className="section-y" data-testid="process-section">
        <div className="container-x">
          <SectionHeader
            eyebrow="Process"
            title={<>A clear, <span className="text-brand-gradient">predictable</span> path from idea to launch.</>}
            sub="Weekly checkpoints, working software early, and zero surprises."
          />
          <div className="relative mt-14">
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent md:block" />
            <div className="grid gap-8 md:grid-cols-2">
              {PROCESS_STEPS.map((p, i) => (
                <motion.div key={p.n} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }} className={`glass rounded-2xl p-7 ${i % 2 ? "md:translate-y-12" : ""}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-white/50">{p.n}</span>
                    <p.icon className="h-4 w-4 text-[#06b6d4]" />
                  </div>
                  <h3 className="font-display mt-3 text-2xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm text-white/60">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Portfolio preview ────────────────────────────────── */}
      <section className="section-y" data-testid="portfolio-section">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Portfolio"
              title={<>Recent work we're <span className="text-brand-gradient">proud of</span>.</>}
              sub="A small selection — see all on the portfolio page."
            />
            <Link to="/portfolio" className="hidden shrink-0 text-sm text-white/70 underline-grow md:inline-flex">
              View all →
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO.slice(0, 6).map((p, i) => (
              <motion.article key={p.id} {...fadeUp} transition={{ duration: 0.5, delay: (i % 3) * 0.08 }} className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                <div className="aspect-[5/4] overflow-hidden">
                  <img src={p.cover} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="chip">{p.category}</span>
                    <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <h3 className="font-display mt-3 text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-sm text-white/55">{p.summary}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing preview ──────────────────────────────────── */}
      <section className="section-y" data-testid="pricing-section">
        <div className="container-x">
          <SectionHeader
            eyebrow="Pricing"
            title={<>Transparent pricing, <span className="text-brand-gradient">zero surprises</span>.</>}
            sub="Pick a plan or talk to us about a custom engagement."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PRICING.monthly.map((t, i) => (
              <motion.div
                key={t.name}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.08 }}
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
                      <span className="font-display text-4xl font-semibold text-white">${t.price.toLocaleString()}</span>
                      <span className="text-sm text-white/50">/ project</span>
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
                <Link to="/contact" className={`mt-7 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-medium ${t.highlight ? "bg-white text-black" : "border border-white/15 text-white hover:bg-white/[0.06]"}`}>
                  {t.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────── */}
      <section className="section-y" data-testid="testimonials-section">
        <div className="container-x">
          <SectionHeader
            eyebrow="Loved by founders"
            title={<>Words from <span className="text-brand-gradient">teams we've built with</span>.</>}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.slice(0, 6).map((t, i) => (
              <motion.figure key={t.name} {...fadeUp} transition={{ duration: 0.5, delay: (i % 3) * 0.08 }} className="glass rounded-2xl p-6">
                <div className="flex items-center gap-1 text-yellow-300">
                  {[...Array(5)].map((_, k) => <Star key={k} className="h-3.5 w-3.5 fill-current" />)}
                </div>
                <blockquote className="mt-4 text-white/85">"{t.quote}"</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-9 w-9 rounded-full" />
                  <div>
                    <div className="text-sm font-medium text-white">{t.name}</div>
                    <div className="text-xs text-white/50">{t.role}</div>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────── */}
      <section className="section-y" data-testid="stats-section">
        <div className="container-x">
          <div className="glass-strong rounded-3xl p-10 md:p-14">
            <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
              <StatCounter value={120} suffix="+" label="Projects delivered" />
              <StatCounter value={85} suffix="+" label="Happy clients" />
              <StatCounter value={12} suffix="" label="Countries served" />
              <StatCounter value={99.99} decimals={2} suffix="%" label="Uptime SLA" />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="section-y" data-testid="faq-section">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHeader
              eyebrow="FAQ"
              title={<>Answers to the <span className="text-brand-gradient">questions you actually ask</span>.</>}
              sub="Still curious? Drop us a note — we reply within a business day."
            />
            <Link to="/contact" className="mt-7 inline-flex items-center gap-1 text-sm text-white/70 underline-grow">
              Ask us anything <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="md:col-span-7 space-y-3">
            {FAQS.slice(0, 5).map((f, i) => (
              <details key={i} className="group glass rounded-2xl p-5 open:bg-white/[0.04]" data-testid={`faq-item-${i}`}>
                <summary className="flex cursor-pointer list-none items-center justify-between text-left">
                  <span className="font-display text-base font-medium text-white">{f.q}</span>
                  <span className="ml-4 grid h-7 w-7 place-items-center rounded-full border border-white/10 text-white/70 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-white/65">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="relative pb-32" data-testid="cta-section">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[28px] glass-strong p-10 md:p-16">
            <div className="absolute -left-32 -top-24 h-96 w-96 rounded-full bg-[#2563eb]/30 blur-3xl" />
            <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#7c3aed]/30 blur-3xl" />
            <div className="relative grid items-center gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-display text-3xl font-semibold text-white md:text-5xl">
                  Have an idea? <span className="text-brand-gradient">Let's build it.</span>
                </h3>
                <p className="mt-4 max-w-md text-white/65">
                  Tell us about your project — we'll respond with next steps within one business day.
                </p>
              </div>
              <div className="flex flex-wrap justify-start gap-3 md:justify-end">
                <MagneticButton as={Link} to="/contact" className="btn-primary text-base">
                  Start a project <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton as="a" href={`mailto:${SITE.email}`} className="btn-ghost text-base">
                  Email us
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
