import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className="group rounded-lg bg-white p-5 shadow-soft ring-1 ring-black/5 transition hover:-translate-y-1">
      <p className="text-sm font-black uppercase text-gold">From Rs {service.startingPrice.toLocaleString()}</p>
      <h3 className="mt-2 text-xl font-black text-ink">{service.shortTitle}</h3>
      <p className="mt-3 min-h-20 text-sm leading-6 text-gray-600">{service.intro}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-ink">
        View service <ArrowRight size={16} className="transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
