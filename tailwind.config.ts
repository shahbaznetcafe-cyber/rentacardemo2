import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        gold: "#d99a22",
        road: "#f5f3ef"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(17,24,39,.10)"
      }
    }
  },
  plugins: []
};

export default config;
