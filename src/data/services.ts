import type { Service } from "@/lib/types";

export const services: Service[] = [
  {
    slug: "rent-a-car-with-driver",
    title: "Rent a Car with Driver in Faisalabad",
    shortTitle: "With Driver",
    intro: "Professional driver service for airport, city travel, meetings, family visits, and out-city routes.",
    startingPrice: 8500,
    useCases: ["Airport pickup", "Corporate meetings", "Family travel", "Out-city drops"],
    faqs: [{ question: "Driver charges included hain?", answer: "Most city packages include driver. Fuel and overtime are confirmed before booking." }]
  },
  {
    slug: "self-drive-car-rental",
    title: "Self Drive Car Rental in Faisalabad",
    shortTitle: "Self Drive",
    intro: "Selected economy and sedan cars are available for verified self-drive customers.",
    startingPrice: 7000,
    useCases: ["Personal use", "Business visits", "Family errands", "Weekly rental"],
    faqs: [{ question: "Self drive ke liye kya chahye?", answer: "Valid license, CNIC/passport verification, deposit, and signed rental terms are required." }]
  },
  {
    slug: "airport-pickup-drop",
    title: "Airport Pickup and Drop Faisalabad",
    shortTitle: "Airport Pickup",
    intro: "On-time airport pickup/drop with clean sedans, SUVs and vans.",
    startingPrice: 5500,
    useCases: ["Faisalabad airport", "Guest pickup", "Business arrivals", "Family departures"],
    faqs: [{ question: "Flight delay ho jaye to?", answer: "Please share flight number. Waiting terms are confirmed during booking." }]
  },
  {
    slug: "wedding-car-rental",
    title: "Wedding Car Rental in Faisalabad",
    shortTitle: "Wedding Cars",
    intro: "Premium cars and SUVs for wedding events, guest movement, and family transport.",
    startingPrice: 14000,
    useCases: ["Baraat", "Walima", "VIP guest pickup", "Family convoy"],
    faqs: [{ question: "Decoration included hai?", answer: "Decoration is optional and priced separately based on car and event timing." }]
  },
  {
    slug: "monthly-car-rental",
    title: "Monthly Car Rental in Faisalabad",
    shortTitle: "Monthly Rental",
    intro: "Monthly car rental for businesses, staff transport, project teams, and regular family use.",
    startingPrice: 155000,
    useCases: ["Corporate use", "Sales teams", "Family monthly car", "Project transport"],
    faqs: [{ question: "Monthly rent mein fuel included hai?", answer: "Usually fuel is separate. Driver, mileage and maintenance terms are agreed before confirmation." }]
  },
  {
    slug: "out-city-drop-service",
    title: "Out-City Drop Service from Faisalabad",
    shortTitle: "Out-City Drop",
    intro: "Route-based pricing for Lahore, Islamabad, Multan, Sialkot, Murree, and northern travel.",
    startingPrice: 18000,
    useCases: ["One-way drop", "Round trip", "Family tours", "Business travel"],
    faqs: [{ question: "Out-city price final kaise hota hai?", answer: "Car type, route, waiting time, return plan, tolls and fuel are confirmed before final price." }]
  },
  {
    slug: "vans-coaster-rental",
    title: "Vans and Coaster Rental in Faisalabad",
    shortTitle: "Vans & Coaster",
    intro: "Hiace, vans and coaster rental for group travel, offices, school trips and events.",
    startingPrice: 18000,
    useCases: ["Group tours", "Wedding guests", "Office staff", "School trips"],
    faqs: [{ question: "Coaster kitni seats ka hota hai?", answer: "Common coaster options 22 to 28 seats tak hoti hain depending on vehicle availability." }]
  },
  {
    slug: "luxury-car-rental",
    title: "Luxury Car Rental in Faisalabad",
    shortTitle: "Luxury Cars",
    intro: "Premium sedans and SUVs for executive visits, events, weddings and VIP movement.",
    startingPrice: 14000,
    useCases: ["VIP pickup", "Corporate guests", "Wedding events", "Premium family travel"],
    faqs: [{ question: "Luxury car self-drive milti hai?", answer: "Most luxury cars driver ke sath available hoti hain for safety and vehicle protection." }]
  },
  {
    slug: "economy-car-rental",
    title: "Economy Car Rental in Faisalabad",
    shortTitle: "Economy Cars",
    intro: "Affordable Yaris and Corolla options for daily rent, errands, family use and short trips.",
    startingPrice: 7000,
    useCases: ["Daily rent", "City travel", "Family visits", "Weekly rental"],
    faqs: [{ question: "Sab se economical car konsi hai?", answer: "Yaris usually economical option hoti hai; final price date and availability ke mutabiq confirm hota hai." }]
  }
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
