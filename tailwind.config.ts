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
        bg: "var(--bg)",
        "bg-soft": "var(--bg-soft)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        "ink-faint": "var(--ink-faint)",
        red: {
          DEFAULT: "var(--red)",
          dim: "var(--red-dim)",
          deep: "var(--red-deep)",
        },
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "-apple-system", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      borderRadius: {
        xl2: "1.75rem",
        xl3: "2.25rem",
      },
      boxShadow: {
        card: "0 1px 1px rgba(0,0,0,0.4), 0 24px 48px -20px rgba(0,0,0,0.75)",
        "card-hover":
          "0 1px 1px rgba(0,0,0,0.4), 0 30px 60px -18px rgba(0,0,0,0.8), 0 0 0 1px rgba(250,243,239,0.06)",
        glow: "0 0 0 1px rgba(232,38,43,0.4), 0 20px 60px -12px rgba(232,38,43,0.45)",
      },
      keyframes: {
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseglow: {
          "0%,100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 14s linear infinite",
        float: "float 5s ease-in-out infinite",
        pulseglow: "pulseglow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
