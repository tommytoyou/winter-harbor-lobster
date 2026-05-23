import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F1729",
          mid: "#162040",
          light: "#1E2D5A",
          deep: "#090E1A",
        },
        gold: {
          DEFAULT: "#D4AF77",
          light: "#E8CEAA",
          warm: "#C9A055",
          dark: "#9A7540",
          pale: "#F2E8D5",
        },
        burgundy: {
          DEFAULT: "#8B3252",
          light: "#B04068",
          dark: "#5C1F35",
        },
        harbor: {
          dark: "#0F1729",
          charcoal: "#162040",
          warm: "#0D0F18",
          cream: "#F5EDD8",
          mist: "#7A8FA0",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-sm": ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.1" }],
        "display-md": ["clamp(3rem, 6vw, 5rem)", { lineHeight: "1.05" }],
        "display-lg": ["clamp(4rem, 8vw, 7rem)", { lineHeight: "1.0" }],
      },
      letterSpacing: {
        luxury: "0.25em",
        "ultra-wide": "0.45em",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
