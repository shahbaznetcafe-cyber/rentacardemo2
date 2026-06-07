import Link from "next/link";
import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "dark" | "light";
};

export function AppButton({ href, children, variant = "primary" }: ButtonProps) {
  const styles = {
    primary: "bg-gold text-ink hover:bg-[#efb143]",
    dark: "bg-ink text-white hover:bg-black",
    light: "bg-white text-ink ring-1 ring-black/10 hover:bg-road"
  };

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}

export function CallButton({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={`tel:+${siteConfig.phone}`}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-bold text-ink ring-1 ring-black/10 transition hover:bg-road"
    >
      <Phone size={compact ? 17 : 18} />
      {compact ? "Call" : "Call Now"}
    </a>
  );
}
