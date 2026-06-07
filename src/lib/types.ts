export type CarCategory = "Economy" | "Sedan" | "Luxury" | "SUV" | "Van" | "Coaster" | "Wedding";

export type Car = {
  slug: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  category: CarCategory;
  seats: number;
  transmission: "Automatic" | "Manual";
  fuelType: "Petrol" | "Diesel" | "Hybrid";
  ac: boolean;
  dailyPrice: number;
  weeklyPrice?: number;
  monthlyPrice?: number;
  withDriver: boolean;
  selfDrive: boolean;
  securityDeposit: number;
  mileageLimit: string;
  availability: "Available" | "Limited" | "Booked";
  featured: boolean;
  image: string;
  gallery: string[];
  description: string;
  terms: string[];
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  intro: string;
  startingPrice: number;
  useCases: string[];
  faqs: Array<{ question: string; answer: string }>;
};

export type RoutePrice = {
  destination: string;
  sedanPrice: number;
  premiumSedanPrice: number;
  suvPrice: number;
  vanPrice: number;
};
