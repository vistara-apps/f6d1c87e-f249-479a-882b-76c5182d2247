import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        fg: "var(--color-fg)",
        "fg-secondary": "var(--color-fg-secondary)",
        primary: "var(--color-primary)",
        accent: "var(--color-accent)",
        success: "var(--color-success)",
        error: "var(--color-error)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        none: "0",
        sm: "6px",
        md: "10px",
        lg: "16px",
        full: "9999px",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "20px",
        xl: "32px",
        xxl: "48px",
      },
      boxShadow: {
        sm: "0 1px 2px hsla(0, 0%, 0%, 0.05)",
        md: "0 4px 6px hsla(0, 0%, 0%, 0.1), 0 2px 4px hsla(0, 0%, 0%, 0.06)",
        lg: "0 8px 24px hsla(262, 83%, 58%, 0.12)",
        xl: "0 20px 25px hsla(0, 0%, 0%, 0.1), 0 8px 10px hsla(0, 0%, 0%, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
