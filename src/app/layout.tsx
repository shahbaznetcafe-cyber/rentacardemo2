import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MobileStickyActions } from "@/components/mobile-sticky-actions";
import { siteConfig } from "@/data/site";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: `${siteConfig.businessName} | Rent a Car in Faisalabad`,
    template: `%s | ${siteConfig.businessName}`
  },
  description:
    "Book clean and affordable rent a car service in Faisalabad with WhatsApp booking, airport pickup, out-city routes, wedding cars, SUVs, vans and self-drive options.",
  openGraph: {
    title: `${siteConfig.businessName} | Rent a Car in Faisalabad`,
    description: "WhatsApp-first car rental booking in Faisalabad with clear prices and clean vehicles.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileStickyActions />
      </body>
    </html>
  );
}
