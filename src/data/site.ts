export const siteConfig = {
  businessName: "Faisalabad Rent A Car",
  city: "Faisalabad",
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "923001234567",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567",
  email: "booking@faisalabadrentacar.pk",
  address: "D Ground, Faisalabad",
  tagline: "Clean cars, verified drivers, clear prices."
};

export const faqs = [
  {
    question: "Kya booking confirm foran ho jati hai?",
    answer:
      "Form ya WhatsApp request ke baad team availability, driver, route, documents aur deposit confirm karke booking final karti hai."
  },
  {
    question: "Self drive car mil sakti hai?",
    answer:
      "Selected cars par self-drive available hai. Valid license, CNIC/passport verification, security deposit aur mileage terms apply hoti hain."
  },
  {
    question: "Airport pickup available hai?",
    answer:
      "Haan, Faisalabad airport pickup/drop available hai. Flight time aur pickup location booking request mein add kar dein."
  },
  {
    question: "Out-city drop ka price fixed hai?",
    answer:
      "Popular routes ke guide prices website par hain. Final price car type, return, waiting time aur route details ke baad confirm hota hai."
  }
];

export const testimonials = [
  {
    name: "Hassan Ali",
    text: "Airport pickup time par hua aur driver professional tha. Price bhi pehle clear bata diya gaya."
  },
  {
    name: "Ayesha Khan",
    text: "Family trip ke liye clean Corolla mili. WhatsApp par booking simple thi."
  },
  {
    name: "Rana Traders",
    text: "Monthly corporate car ke liye response fast aur service reliable rahi."
  }
];
