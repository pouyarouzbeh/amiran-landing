import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#eef6ef",
          100: "#dcebdc",
          200: "#bad7be",
          300: "#8fbd99",
          400: "#5e9c70",
          500: "#397b52",
          600: "#286442",
          700: "#1e5036",
          800: "#173d2b",
          900: "#102b20",
          950: "#081a12",
        },
        rice: {
          50: "#fffdf7",
          100: "#faf5e9",
          200: "#f2e7cf",
          300: "#e6d3ac",
          400: "#d0b47c",
          500: "#b28d50",
          600: "#92713c",
        },
        amber: {
          500: "#e0a43a",
          600: "#c88724",
        },
      },
      boxShadow: {
        soft: "0 18px 60px rgba(23, 61, 43, 0.10)",
        card: "0 10px 35px rgba(23, 61, 43, 0.08)",
        float: "0 20px 60px rgba(31, 52, 32, 0.22)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      fontFamily: {
        sans: ["var(--font-iran-sans)", "Tahoma", "Arial", "sans-serif"],
      },
      backgroundImage: {
        "grain-light": "radial-gradient(rgba(23,61,43,0.055) 0.55px, transparent 0.55px)",
      },
    },
  },
  plugins: [],
};

export default config;
