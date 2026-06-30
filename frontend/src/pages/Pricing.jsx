import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Check, ArrowRight, Sparkles, MessageCircle, IndianRupee } from "lucide-react";
import { PRICING, inr, whatsapp } from "@/lib/data";
import { createDepositOrder, fetchPaymentsConfig, loadRazorpayCheckout, verifyDeposit } from "@/lib/api";
import MagneticButton from "@/components/site/MagneticButton";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const [rzpEnabled, setRzpEnabled] = useState(false);

  useEffect(() => {
    fetchPaymentsConfig()
      .then((c) => setRzpEnabled(!!c.enabled))
      .catch(() => setRzpEnabled(false));
  }, []);

  return (
    <div data-testid="page-pricing" className="container-x section-y">
      <div className="text-center">
        <span className="chip mx-auto font-mono uppercase tracking-[0.18em]"><Sparkles className="h-3.5 w-3.5 text-[#06b6d4]" /> Pricing</span>
        <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
          Simple, <span className="text-brand-gradient">transparent INR pricing</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/65">
          Pay 25% online to lock the start date — balance on milestones. UPI, cards & net-banking via Razorpay.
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
          <PricingCard key={t.name} tier={t} delay={i * 0.08} yearly={yearly} rzpEnabled={rzpEnabled} />
        ))}
      </div>

      <div className="mt-16 grid gap-3 text-center text-sm text-white/55 md:grid-cols-2">
        <div className="glass rounded-2xl p-5 text-left">
          <p className="font-display text-base font-semibold text-white">How the 25% deposit works</p>
          <p className="mt-2 text-white/65">Click <em>Pay 25% deposit</em> on any tier to open Razorpay Checkout. Once paid, we lock your start date and begin the discovery sprint. Balance billed on milestones.</p>
        </div>
        <div className="glass rounded-2xl p-5 text-left">
          <p className="font-display text-base font-semibold text-white">Need a custom quote?</p>
          <p className="mt-2 text-white/65">
            <Link className="underline-grow text-white" to="/contact">Start a project</Link> or
            <a className="ml-1 underline-grow text-white" href={whatsapp("Hi Neurix, I'd like a custom pricing quote.")} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            {" "}— we usually reply within an hour during working hours.
          </p>
        </div>
      </div>
    </div>
  );
}

function PricingCard({ tier, delay, yearly, rzpEnabled }) {
  const factor = yearly ? 0.8 : 1;
  const displayPrice = tier.price ? Math.round(tier.price * factor) : null;
  const [busy, setBusy] = useState(false);

  const onPayDeposit = async () => {
    if (!tier.price) return;
    if (!rzpEnabled) {
      toast.info("Razorpay isn't configured yet. Please share your Razorpay test keys with us — we'll wire it up in minutes.");
      return;
    }
    try {
      setBusy(true);
      const ok = await loadRazorpayCheckout();
      if (!ok) throw new Error("Couldn't load Razorpay Checkout");
      const order = await createDepositOrder({
        tier: tier.name,
        base_amount_inr: displayPrice,
      });
      const options = {
        key: order.key_id,
        amount: order.amount_paise,
        currency: "INR",
        name: "Neurix Solutions",
        description: `${tier.name} plan — 25% deposit (₹${inr(order.deposit_inr)} of ₹${inr(displayPrice)})`,
        order_id: order.order_id,
        theme: { color: "#7c3aed" },
        handler: async (response) => {
          try {
            await verifyDeposit({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            toast.success("Payment received — we'll be in touch within one business day.");
          } catch (e) {
            toast.error("Payment captured but verification failed. We'll reconcile manually.");
          }
        },
        modal: {
          ondismiss: () => toast.message("Payment cancelled."),
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (resp) => toast.error(resp?.error?.description || "Payment failed."));
      rzp.open();
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Couldn't start payment. Please try WhatsApp.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      data-testid={`pricing-card-${tier.name.toLowerCase()}`}
      className={`relative rounded-3xl p-7 ${tier.highlight ? "ring-brand bg-[linear-gradient(180deg,rgba(124,58,237,0.12),rgba(6,182,212,0.04))]" : "glass"}`}
    >
      {tier.highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 chip font-mono text-[10px]">MOST POPULAR</span>
      )}
      <h3 className="font-display text-xl font-semibold text-white">{tier.name}</h3>
      <p className="mt-1.5 text-sm text-white/55">{tier.tagline}</p>
      <div className="mt-5">
        {displayPrice ? (
          <div className="flex items-baseline gap-1">
            <IndianRupee className="h-5 w-5 text-white/70" />
            <span className="font-display text-4xl font-semibold text-white">{inr(displayPrice)}</span>
            <span className="ml-1 text-sm text-white/50">+ {yearly ? "/ month" : ""} </span>
            {!yearly && <span className="ml-1 text-sm text-white/50">starting</span>}
          </div>
        ) : (
          <div className="font-display text-3xl text-white">Custom</div>
        )}
        {displayPrice && (
          <p className="mt-1.5 text-xs text-white/45">
            25% deposit ≈ ₹{inr(Math.round(displayPrice / 4))} to start.
          </p>
        )}
      </div>
      {tier.idealFor && (
        <p className="mt-3 text-xs text-white/55"><span className="text-white/70">Ideal for:</span> {tier.idealFor}</p>
      )}
      <ul className="mt-6 space-y-2.5">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-white/70">
            <Check className="mt-0.5 h-4 w-4 text-[#06b6d4]" /> {f}
          </li>
        ))}
      </ul>

      <div className="mt-7 space-y-2">
        <MagneticButton
          as={Link}
          to="/contact"
          className={`flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-medium ${tier.highlight ? "bg-white text-black" : "border border-white/15 text-white hover:bg-white/[0.06]"}`}
        >
          {tier.cta} <ArrowRight className="h-3.5 w-3.5" />
        </MagneticButton>

        {tier.price && (
          <button
            type="button"
            onClick={onPayDeposit}
            disabled={busy}
            data-testid={`pay-deposit-${tier.name.toLowerCase()}`}
            className="btn-primary flex w-full items-center justify-center gap-1.5 text-sm disabled:opacity-60"
          >
            {busy ? "Opening Razorpay…" : <>Pay 25% deposit · ₹{inr(Math.round(displayPrice / 4))}</>}
          </button>
        )}

        <a
          href={whatsapp(`Hi Neurix, I'm interested in the ${tier.name} plan. Could we chat?`)}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`whatsapp-${tier.name.toLowerCase()}`}
          className="flex w-full items-center justify-center gap-1.5 rounded-full border border-white/10 px-5 py-2.5 text-sm text-white/85 hover:bg-white/[0.05]"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" /> Ask on WhatsApp
        </a>
      </div>
    </motion.div>
  );
}
