import Image from "next/image";
import Link from "next/link";
import { CheckCircle, Clock, MapPin, ShieldCheck, Star, Users, type LucideIcon } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { AppButton } from "@/components/buttons";
import { CarCard } from "@/components/car-card";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { cars } from "@/data/cars";
import { routes } from "@/data/routes";
import { faqs, siteConfig, testimonials } from "@/data/site";
import { services } from "@/data/services";

const trustBadges = ["Verified Drivers", "Clean Vehicles", "Transparent Pricing", "24/7 Support", "Airport Pickup", "Out-City Trips"];

const reasons: Array<{ Icon: LucideIcon; title: string; copy: string }> = [
  { Icon: ShieldCheck, title: "Verified Drivers", copy: "Driver identity and trip details are confirmed before booking." },
  { Icon: Clock, title: "Fast Response", copy: "WhatsApp-first flow makes availability confirmation quick." },
  { Icon: MapPin, title: "Faisalabad Routes", copy: "Airport, city and out-city route pricing is easy to compare." },
  { Icon: Users, title: "Family Friendly", copy: "Sedans, SUVs, vans and coasters for different group sizes." }
];

export default function HomePage() {
  const featuredCars = cars.filter((car) => car.featured);

  return (
    <>
      <section className="bg-ink text-white">
        <div className="section-shell grid min-h-[calc(100vh-64px)] items-center gap-10 py-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-gold">Rent a car in Faisalabad</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight tracking-normal md:text-6xl">
              Reliable Rent a Car Service in Faisalabad
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78">
              Book clean, comfortable and affordable cars for daily, weekly, monthly, airport, wedding, corporate and
              out-city travel. Available with professional drivers and selected self-drive options.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <AppButton href="/booking">Book Now</AppButton>
              <AppButton href="/cars" variant="light">View Cars</AppButton>
              <AppButton href={`https://wa.me/${siteConfig.whatsapp}`} variant="dark">WhatsApp Booking</AppButton>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {trustBadges.map((badge) => (
                <span key={badge} className="flex items-center gap-2 rounded-md bg-white/8 px-3 py-2 text-sm font-bold text-white/86">
                  <CheckCircle size={16} className="text-gold" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80"
                alt="Premium rent a car service in Faisalabad"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 48vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="-mt-10 pb-16">
        <div className="section-shell">
          <BookingForm compact />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-shell">
          <SectionHeading eyebrow="Fleet" title="Featured Cars With Clear Daily Prices" copy="Compare clean economy cars, sedans, SUVs and vans before you send a booking request." />
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuredCars.map((car) => <CarCard key={car.slug} car={car} />)}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section-shell">
          <SectionHeading eyebrow="Services" title="Rental Options For Every Trip Type" copy="Book with driver, self-drive, airport pickup, wedding cars, monthly rentals and out-city drops from Faisalabad." />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {services.slice(0, 6).map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-shell grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <SectionHeading eyebrow="How it works" title="Simple Manual Confirmation Flow" copy="Local car rental needs availability, driver, route, documents and deposit confirmation before the booking is final." />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Send Request", "Choose car, route and timing from the booking form."],
              ["Confirm Details", "Team confirms availability, price, driver and documents."],
              ["Start Trip", "Advance/deposit is verified and the vehicle is assigned."]
            ].map(([title, copy], index) => (
              <div key={title} className="rounded-lg bg-road p-5">
                <span className="flex size-10 items-center justify-center rounded-md bg-ink font-black text-white">{index + 1}</span>
                <h3 className="mt-4 font-black text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Routes" title="Popular Out-City Drop Rates" copy="Guide prices for common Faisalabad routes. Final price is confirmed on WhatsApp after route details." />
            <AppButton href="/routes" variant="dark">View All Routes</AppButton>
          </div>
          <div className="mt-8 overflow-hidden rounded-lg bg-white shadow-soft ring-1 ring-black/5">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-ink text-white">
                <tr>
                  <th className="px-5 py-4">Route</th>
                  <th className="px-5 py-4">Sedan</th>
                  <th className="px-5 py-4">Premium Sedan</th>
                  <th className="px-5 py-4">SUV</th>
                  <th className="px-5 py-4">Van</th>
                </tr>
              </thead>
              <tbody>
                {routes.slice(0, 5).map((route) => (
                  <tr key={route.destination} className="border-b border-black/5">
                    <td className="px-5 py-4 font-bold">Faisalabad to {route.destination}</td>
                    <td className="px-5 py-4">Rs {route.sedanPrice.toLocaleString()}</td>
                    <td className="px-5 py-4">Rs {route.premiumSedanPrice.toLocaleString()}</td>
                    <td className="px-5 py-4">Rs {route.suvPrice.toLocaleString()}</td>
                    <td className="px-5 py-4">Rs {route.vanPrice.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-shell grid gap-5 md:grid-cols-4">
          {reasons.map(({ Icon, title, copy }) => (
            <div key={title} className="rounded-lg bg-road p-5">
              <Icon className="text-gold" size={28} />
              <h3 className="mt-4 font-black text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="section-shell">
          <SectionHeading eyebrow="Reviews" title="Customer Feedback" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {testimonials.map((review) => (
              <div key={review.name} className="rounded-lg bg-white p-5 shadow-soft ring-1 ring-black/5">
                <div className="flex gap-1 text-gold">{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={16} fill="currentColor" />)}</div>
                <p className="mt-4 text-sm leading-6 text-gray-700">{review.text}</p>
                <p className="mt-4 font-black text-ink">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-shell">
          <SectionHeading eyebrow="FAQ" title="Common Booking Questions" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-lg bg-road p-5">
                <h3 className="font-black text-ink">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-lg bg-ink p-8 text-white">
            <h2 className="text-3xl font-black">Need a car today?</h2>
            <p className="mt-3 max-w-2xl text-white/75">Send your booking request and our team will confirm availability, price and driver details.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <AppButton href="/booking">Book Now</AppButton>
              <Link href={`https://wa.me/${siteConfig.whatsapp}`} className="rounded-md bg-white px-5 py-3 text-sm font-black text-ink">WhatsApp</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
