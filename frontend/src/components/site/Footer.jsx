import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { ArrowUpRight, Linkedin, Twitter, Instagram, Send, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { SITE, NAV_LINKS, SERVICES, mailto, whatsapp } from "@/lib/data";
import { subscribeNewsletter } from "@/lib/api";
import Logo from "@/components/site/Logo";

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
            <Logo />
            <p className="mt-4 max-w-md text-sm text-white/60">
              {SITE.tagline} Headquartered in {SITE.location.city}, India. {SITE.location.reach}.
            </p>

            <div className="mt-5 space-y-2 text-sm text-white/70">
              <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-[#06b6d4]" />{SITE.location.full} · <span className="text-white/55">{SITE.location.reach}</span></p>
              <p className="flex items-start gap-2"><Clock className="mt-0.5 h-4 w-4 text-[#7c3aed]" />{SITE.hours.full}</p>
              <p className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 text-[#2563eb]" /><a className="hover:text-white" href={mailto()}>{SITE.email}</a></p>
              <p className="flex items-start gap-2"><MessageCircle className="mt-0.5 h-4 w-4 text-[#25D366]" /><a className="hover:text-white" href={whatsapp()} target="_blank" rel="noopener noreferrer">{SITE.phone} — WhatsApp</a></p>
            </div>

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
              <a href={SITE.socials.instagram} aria-label="Instagram" className="rounded-full border border-white/10 p-2 hover:text-white"><Instagram className="h-4 w-4" /></a>
              <a href={whatsapp()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="rounded-full border border-white/10 p-2 hover:text-white"><MessageCircle className="h-4 w-4" /></a>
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
            <h4 className="text-sm font-semibold text-white">Get in touch</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li><a className="hover:text-white" href={mailto()}>Email us</a></li>
              <li><a className="hover:text-white" href={whatsapp()} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
              <li><Link className="hover:text-white" to="/contact">Start a project <ArrowUpRight className="inline h-3.5 w-3.5" /></Link></li>
              <li><Link className="hover:text-white" to="/faq">FAQ</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-white/40 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {SITE.name}. Crafted with care by {SITE.founder} & {SITE.cofounder} · {SITE.location.full}</p>
          <div className="flex items-center gap-5">
            <Link className="hover:text-white" to="/privacy">Privacy</Link>
            <Link className="hover:text-white" to="/terms">Terms</Link>
            <span className="font-mono">v1.1 · live</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
