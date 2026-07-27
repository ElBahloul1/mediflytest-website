import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F3F7F6", // pale teal-white background — cool, not the generic cream
        ink: "#0E201D", // near-black with a teal undertone, primary text
        slate: "#51655F", // secondary/muted text
        teal: {
          50: "#EAF4F3",
          100: "#CFE6E3",
          300: "#7BB9B2",
          500: "#1F8A82", // brand mid teal (from logo)
          600: "#106B65",
          700: "#0E6E6A", // primary brand teal
          900: "#0B3D3B", // deep teal for dark sections
        },
        amber: {
          500: "#E2661C", // accent — lifted from the bolded highlights in the deck
          600: "#C4530F",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        soft: "0 2px 10px rgba(14, 32, 29, 0.06)",
        card: "0 8px 30px rgba(11, 61, 59, 0.08)",
        lift: "0 20px 45px rgba(11, 61, 59, 0.14)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      backgroundImage: {
        hexes:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100' viewBox='0 0 56 100'%3E%3Cpath d='M28 0 L56 16 L56 50 L28 66 L0 50 L0 16 Z' fill='none' stroke='%230E6E6A' stroke-opacity='0.06' stroke-width='1.2'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        dash: {
          to: { strokeDashoffset: "-200" },
        },
      },
      animation: {
        dash: "dash 6s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
