import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#FAF7EE",
          100: "#F4ECD4",
          200: "#E9D8A4",
          300: "#DEC474",
          400: "#D3B044",
          500: "#C59B27", // Refined warm metallic gold
          600: "#B88E1B",
          700: "#947012",
          800: "#6F520B",
          900: "#4B3605",
          950: "#2B1E01",
        },
        stone: {
          850: "#17171a",
          925: "#0f0f12",
          950: "#09090b",
        },
        champagne: {
          50: "#FDFAF6",
          100: "#F9F4EC",
          200: "#F2E9DB",
          300: "#E8DAC4",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Cormorant Garamond", "serif"],
        editorial: ["var(--font-serif)", "Cormorant Garamond", "serif"],
        playfair: ["var(--font-serif)", "Cormorant Garamond", "serif"],
        arabic: ["var(--font-arabic)", "Alexandria", "sans-serif"],
        display: ["var(--font-serif)", "Cormorant Garamond", "serif"],
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
        luxury: "0.2em",
        superluxury: "0.28em",
      },
      boxShadow: {
        "liquid": "0 20px 40px -15px rgba(0,0,0,0.06), 0 0 1px 1px rgba(0,0,0,0.04)",
        "liquid-dark": "0 20px 40px -15px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.08)",
        "gold-glow": "0 10px 30px -5px rgba(197, 155, 39, 0.25)",
        "float": "0 30px 60px -12px rgba(0,0,0,0.12), 0 18px 36px -18px rgba(0,0,0,0.08)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
