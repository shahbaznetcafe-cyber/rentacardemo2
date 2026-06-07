import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

export function MobileStickyActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-black/10 bg-white p-3 shadow-soft md:hidden">
      <a href={`tel:+${siteConfig.phone}`} className="flex min-h-11 items-center justify-center gap-2 rounded-md bg-ink text-sm font-bold text-white">
        <Phone size={18} />
        Call
      </a>
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        className="ml-3 flex min-h-11 items-center justify-center gap-2 rounded-md bg-gold text-sm font-bold text-ink"
      >
        <MessageCircle size={18} />
        WhatsApp
      </a>
    </div>
  );
}
