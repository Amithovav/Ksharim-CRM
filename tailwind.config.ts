import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-heebo)", "system-ui", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#1e3a5f",
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#c9a84c",
          foreground: "#1e3a5f",
        },
        surface: "#fffdf9",
        muted: {
          DEFAULT: "#ede8e0",
          foreground: "#64748b",
        },
        warm: {
          muted: "#f0e8de",
        },
      },
      boxShadow: {
        soft: "0 2px 8px rgba(45, 36, 24, 0.06), 0 12px 40px rgba(30, 58, 95, 0.05)",
        card: "0 4px 14px rgba(45, 36, 24, 0.07), 0 2px 6px rgba(30, 58, 95, 0.04)",
      },
    },
  },
  plugins: [],
};
export default config;
