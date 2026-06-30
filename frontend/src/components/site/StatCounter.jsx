import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function StatCounter({ value, suffix = "", label, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const start = 0;
    const target = Number(value);
    const dur = 1400;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(start + (target - start) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-left">
      <div className="font-display text-4xl font-semibold leading-none text-white md:text-6xl">
        {decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString()}
        <span className="text-brand-gradient">{suffix}</span>
      </div>
      <div className="mt-3 text-sm text-white/55">{label}</div>
    </div>
  );
}
