import { Link } from "react-router-dom";
import { SITE } from "@/lib/data";

/** Logo component using the new uploaded mark + Neurix Solutions wordmark.
 *  - `variant="mark"` shows just the brain mark
 *  - `variant="full"` (default) shows mark + wordmark
 */
export default function Logo({ variant = "full", className = "", asLink = true, size = 36 }) {
  const inner = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className="relative grid place-items-center rounded-xl"
        style={{ width: size, height: size, background: "rgba(255,255,255,0.04)" }}
      >
        <img
          src="/neurix-mark.png"
          alt="Neurix Solutions"
          width={size - 6}
          height={size - 6}
          className="object-contain"
          style={{ filter: "drop-shadow(0 4px 16px rgba(124,58,237,0.4))" }}
        />
      </span>
      {variant === "full" && (
        <span className="font-display text-[17px] font-semibold tracking-tight text-white">
          {SITE.name}
        </span>
      )}
    </span>
  );
  if (!asLink) return inner;
  return (
    <Link to="/" data-testid="nav-logo" className="flex items-center">
      {inner}
    </Link>
  );
}
