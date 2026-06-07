import type { Metadata } from "next";
import Link from "next/link";
import { routes } from "@/data/routes";

export const metadata: Metadata = {
  title: "Routes and Pricing",
  description: "Popular Faisalabad out-city route prices for sedan, premium sedan, SUV and van rental."
};

export default function RoutesPage() {
  return (
    <section className="py-14">
      <div className="section-shell">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-gold">Routes</p>
        <h1 className="mt-3 text-4xl font-black text-ink md:text-5xl">Popular Routes & Out-City Drop Rates</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-700">
          Guide prices from Faisalabad. Final quote depends on car type, route, return plan, waiting time, tolls and fuel.
        </p>
        <div className="mt-8 overflow-x-auto rounded-lg bg-white shadow-soft ring-1 ring-black/5">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-ink text-white">
              <tr>
                <th className="px-5 py-4">Route</th>
                <th className="px-5 py-4">Sedan</th>
                <th className="px-5 py-4">Civic / Premium Sedan</th>
                <th className="px-5 py-4">SUV</th>
                <th className="px-5 py-4">Van</th>
                <th className="px-5 py-4">Book</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((route) => (
                <tr key={route.destination} className="border-b border-black/5">
                  <td className="px-5 py-4 font-black">Faisalabad to {route.destination}</td>
                  <td className="px-5 py-4">Rs {route.sedanPrice.toLocaleString()}</td>
                  <td className="px-5 py-4">Rs {route.premiumSedanPrice.toLocaleString()}</td>
                  <td className="px-5 py-4">Rs {route.suvPrice.toLocaleString()}</td>
                  <td className="px-5 py-4">Rs {route.vanPrice.toLocaleString()}</td>
                  <td className="px-5 py-4">
                    <Link href={`/booking?car=${encodeURIComponent(`Route: ${route.destination}`)}`} className="rounded-md bg-gold px-4 py-2 font-black text-ink">
                      Book
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
