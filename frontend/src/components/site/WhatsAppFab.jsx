import { MessageCircle } from "lucide-react";
import { whatsapp } from "@/lib/data";

/** Floating WhatsApp button (visible on every page). */
export default function WhatsAppFab() {
  return (
    <a
      data-testid="wa-fab"
      href={whatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-[0_18px_40px_-12px_rgba(37,211,102,0.7)] transition-all hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-12px_rgba(37,211,102,0.85)]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden text-sm font-medium sm:inline">Chat on WhatsApp</span>
      <span className="absolute -right-1 -top-1 h-3 w-3 animate-ping rounded-full bg-[#25D366] opacity-75" />
      <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#25D366]" />
    </a>
  );
}
