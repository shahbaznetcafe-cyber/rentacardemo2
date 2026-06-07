import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-ink pb-24 pt-12 text-white md:pb-12">
      <div className="section-shell grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <h2 className="text-xl font-black">{siteConfig.businessName}</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
            Faisalabad rent-a-car service for airport pickup, city travel, weddings, monthly rental, vans and out-city
            drops.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Pages</h3>
          <div className="mt-3 grid gap-2 text-sm text-white/70">
            <Link href="/cars">Cars/Fleet</Link>
            <Link href="/services">Services</Link>
            <Link href="/routes">Routes & Pricing</Link>
            <Link href="/booking">Booking</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Support</h3>
          <div className="mt-3 grid gap-2 text-sm text-white/70">
            <Link href="/faq">FAQ</Link>
            <Link href="/terms">Terms & Conditions</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Contact</h3>
          <p className="mt-3 text-sm text-white/70">Phone: +{siteConfig.phone}</p>
          <p className="mt-2 text-sm text-white/70">Address: {siteConfig.address}</p>
        </div>
      </div>
    </footer>
  );
}
