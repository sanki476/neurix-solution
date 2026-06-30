import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { ArrowUpRight, Github, Linkedin, Twitter, Instagram, Send } from "lucide-react";
import { SITE, NAV_LINKS, SERVICES } from "@/lib/data";
import { subscribeNewsletter } from "@/lib/api";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      setBusy(true);
      await subscribeNewsletter(email);
      toast.success("You're on the list. We'll be in touch.");
      setEmail("");
    } catch (err) {
      toast.error(err?.response?.data?.detail?.[0]?.msg || "Couldn't subscribe right now.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <footer data-testid="site-footer" className="relative z-10 mt-24 border-t border-white/[0.06]">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#2563eb,#7c3aed_60%,#06b6d4)]">
                <span className="font-display text-lg font-bold text-white">N</span>
              </span>
              <span className="font-display text-lg font-semibold">{SITE.name}</span>
            </Link>
            <p className="mt-4 max-w-md text-sm text-white/60">
              {SITE.tagline} Headquartered remote-first. Available worldwide.
            </p>

            <form data-testid="footer-newsletter" onSubmit={submit} className="mt-6 flex max-w-md items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1 pl-4">
              <input
                data-testid="footer-newsletter-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
              />
              <button
                data-testid="footer-newsletter-submit"
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black disabled:opacity-60"
              >
                {busy ? "…" : <>Subscribe <Send className="h-3.5 w-3.5" /></>}
              </button>
            </form>

            <div className="mt-6 flex items-center gap-3 text-white/60">
              <a href={SITE.socials.twitter} aria-label="Twitter" className="rounded-full border border-white/10 p-2 hover:text-white"><Twitter className="h-4 w-4" /></a>
              <a href={SITE.socials.linkedin} aria-label="LinkedIn" className="rounded-full border border-white/10 p-2 hover:text-white"><Linkedin className="h-4 w-4" /></a>
              <a href={SITE.socials.github} aria-label="GitHub" className="rounded-full border border-white/10 p-2 hover:text-white"><Github className="h-4 w-4" /></a>
              <a href={SITE.socials.instagram} aria-label="Instagram" className="rounded-full border border-white/10 p-2 hover:text-white"><Instagram className="h-4 w-4" /></a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              {NAV_LINKS.map((l) => (
                <li key={l.to}><Link className="hover:text-white" to={l.to}>{l.label}</Link></li>
              ))}
              <li><Link className="hover:text-white" to="/career">Careers</Link></li>
              <li><Link className="hover:text-white" to="/blog">Blog</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-white">Services</h4>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-white/60">
              {SERVICES.slice(0, 8).map((s) => (
                <li key={s.slug}><Link className="hover:text-white" to="/services">{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li><a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><Link className="hover:text-white" to="/contact">Start a project <ArrowUpRight className="inline h-3.5 w-3.5" /></Link></li>
              <li><Link className="hover:text-white" to="/faq">FAQ</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-white/40 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {SITE.name}. Crafted with care by {SITE.founder} & {SITE.cofounder}.</p>
          <div className="flex items-center gap-5">
            <Link className="hover:text-white" to="/privacy">Privacy</Link>
            <Link className="hover:text-white" to="/terms">Terms</Link>
            <span className="font-mono">v1.0 · live</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
