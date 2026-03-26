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
        surface: "#ffffff",
        muted: {
          DEFAULT: "#f4f4f5",
          foreground: "#64748b",
        },
      },
      boxShadow: {
        soft: "0 1px 3px rgba(30, 58, 95, 0.06), 0 4px 24px rgba(30, 58, 95, 0.04)",
        card: "0 1px 2px rgba(30, 58, 95, 0.04), 0 8px 32px rgba(30, 58, 95, 0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
