import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { CallButton } from "@/components/buttons";
import { siteConfig } from "@/data/site";

const navItems = [
  ["Home", "/"],
  ["Cars", "/cars"],
  ["Services", "/services"],
  ["Routes", "/routes"],
  ["About", "/about"],
  ["Blog", "/blog"],
  ["Contact", "/contact"]
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink text-white shadow-sm">
      <div className="section-shell flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-base font-black tracking-normal">{siteConfig.businessName}</span>
          <span className="text-xs text-white/65">{siteConfig.tagline}</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-white/82 lg:flex">
          {navItems.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-gold">
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <CallButton />
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-gold px-4 py-2 text-sm font-bold text-ink transition hover:bg-[#efb143]"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
        </div>
        <Link href="/booking" className="rounded-md bg-gold px-4 py-2 text-sm font-bold text-ink md:hidden">
          Book
        </Link>
      </div>
    </header>
  );
}
