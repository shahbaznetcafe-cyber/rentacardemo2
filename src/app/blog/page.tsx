import type { Metadata } from "next";
import Link from "next/link";

const posts = [
  "Best Rent a Car Service in Faisalabad",
  "Rent a Car with Driver in Faisalabad",
  "Airport Pickup Service in Faisalabad",
  "Best Cars for Family Trips",
  "Wedding Car Rental Guide",
  "Monthly Car Rental for Businesses",
  "Faisalabad to Lahore Car Rental Guide",
  "Self Drive vs With Driver: Which is Better?"
];

export const metadata: Metadata = {
  title: "Blog and Travel Guide",
  description: "Rent a car guides, travel tips and service articles for Faisalabad customers."
};

export default function BlogPage() {
  return (
    <section className="py-14">
      <div className="section-shell">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-gold">Blog</p>
        <h1 className="mt-3 text-4xl font-black text-ink md:text-5xl">Travel Guide & Rental Tips</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-700">
          SEO-ready article topics for the first launch. Full articles can be expanded later without changing the site structure.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post} className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-black/5">
              <h2 className="text-xl font-black text-ink">{post}</h2>
              <p className="mt-3 text-sm leading-6 text-gray-700">
                Practical guide for Faisalabad customers comparing cars, routes, prices, documents and booking steps.
              </p>
              <Link href="/booking" className="mt-5 inline-flex rounded-md bg-gold px-4 py-2 text-sm font-black text-ink">
                Book a Car
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
