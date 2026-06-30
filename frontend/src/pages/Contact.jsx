import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Mail, MapPin, Send, ArrowRight, MessageCircle, Phone } from "lucide-react";
import MagneticButton from "@/components/site/MagneticButton";
import { submitContact } from "@/lib/api";
import { SITE } from "@/lib/data";

const initial = { name: "", email: "", phone: "", company: "", service: "", budget: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.name.length < 2) return toast.error("Please enter your name.");
    if (!form.email.includes("@")) return toast.error("Please enter a valid email.");
    if (form.message.length < 10) return toast.error("Message should be at least 10 characters.");
    try {
      setBusy(true);
      await submitContact(form);
      toast.success("Thanks — we'll be in touch within one business day.");
      setSent(true);
      setForm(initial);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Couldn't send right now. Please email us directly.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="page-contact" className="container-x section-y">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div>
          <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> Contact</span>
          <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-6xl">
            Let's build something <span className="text-brand-gradient">remarkable</span>.
          </h1>
          <p className="mt-5 max-w-md text-lg text-white/65">
            Tell us about your project — timelines, goals, links to anything you love. We respond within one business day.
          </p>

          <div className="mt-10 space-y-3">
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 rounded-2xl glass p-4 hover:border-white/25">
              <Mail className="h-5 w-5 text-[#06b6d4]" />
              <div>
                <div className="text-xs text-white/50">Email</div>
                <div className="text-sm text-white">{SITE.email}</div>
              </div>
            </a>
            <div className="flex items-center gap-3 rounded-2xl glass p-4">
              <MessageCircle className="h-5 w-5 text-[#7c3aed]" />
              <div>
                <div className="text-xs text-white/50">Working hours</div>
                <div className="text-sm text-white">Mon – Fri · 09:00 – 19:00 IST</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl glass p-4">
              <MapPin className="h-5 w-5 text-[#2563eb]" />
              <div>
                <div className="text-xs text-white/50">Location</div>
                <div className="text-sm text-white">Remote-first · Available worldwide</div>
              </div>
            </div>
          </div>
        </div>

        <motion.form
          data-testid="contact-form"
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-6 md:p-8"
        >
          {sent ? (
            <div className="py-10 text-center" data-testid="contact-success">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#7c3aed]/20 text-[#06b6d4]">
                <Send className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-5 text-2xl font-semibold text-white">Message received</h3>
              <p className="mt-2 text-white/65">We'll reply within one business day. Meanwhile, feel free to browse our work.</p>
              <button onClick={() => setSent(false)} className="mt-6 inline-flex items-center gap-1 text-sm text-white/70 underline-grow">
                Send another message <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Your name" name="name" value={form.name} onChange={onChange} placeholder="Jane Cooper" required />
                <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} placeholder="jane@company.com" required />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Company" name="company" value={form.company} onChange={onChange} placeholder="Optional" />
                <Field label="Phone" name="phone" value={form.phone} onChange={onChange} placeholder="Optional" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Select label="Service" name="service" value={form.service} onChange={onChange} options={[
                  "Website Development", "Web Application", "E‑Commerce", "Landing Page",
                  "UI / UX Design", "Brand Identity", "AI Automation", "SEO / Growth", "Other",
                ]} />
                <Select label="Budget (USD)" name="budget" value={form.budget} onChange={onChange} options={[
                  "< $2k", "$2k – $5k", "$5k – $15k", "$15k – $50k", "$50k+",
                ]} />
              </div>
              <Field tag="textarea" label="Tell us about the project" name="message" value={form.message} onChange={onChange} placeholder="Goals, timelines, links to anything you love…" required />
              <MagneticButton type="submit" disabled={busy} data-testid="contact-submit" className="btn-primary mt-2 w-full text-base disabled:opacity-60">
                {busy ? "Sending…" : (<>Send message <Send className="h-4 w-4" /></>)}
              </MagneticButton>
              <p className="text-center text-xs text-white/40">By submitting, you agree to our privacy policy.</p>
            </div>
          )}
        </motion.form>
      </div>
    </div>
  );
}

function Field({ label, tag = "input", className = "", ...rest }) {
  const Comp = tag;
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-white/45">{label}</span>
      <Comp
        rows={tag === "textarea" ? 5 : undefined}
        className={`w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-all focus:border-white/30 focus:bg-white/[0.05] ${className}`}
        {...rest}
      />
    </label>
  );
}

function Select({ label, options, ...rest }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-white/45">{label}</span>
      <select
        className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-all focus:border-white/30 focus:bg-white/[0.05]"
        {...rest}
      >
        <option value="" className="bg-[#060a17]">Select…</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#060a17]">{o}</option>
        ))}
      </select>
    </label>
  );
}
