import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./config/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "surface-canvas": "#FFFFFF",
        "surface-subtle": "#FBFBFA",
        "surface-secondary": "#F4F4F5",
        "surface-card": "#FFFFFF",
        "surface-muted": "#EBECEF",
        "text-primary": "#09090B",
        "text-secondary": "#71717A",
        "text-muted": "#A1A1AA",
        "border-hairline": "#E4E4E7",
        "border-subtle": "rgba(0, 0, 0, 0.07)",
        "border-active": "#18181B",
        primary: "#09090B",
        "sync-active": "#059669",
        "sync-glow": "rgba(5, 150, 105, 0.12)",
        "accent-warm": "#C08532",
        "code-surface": "#F4F4F5",
        "code-chrome": "#ECECEE",
        error: "#E11D48",
        // Preserved tokens for /docs compatibility
        bg: {
          primary: "var(--color-bg-primary)",
          secondary: "var(--color-bg-secondary)",
          elevated: "var(--color-bg-elevated)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
          muted: "var(--color-accent-muted)",
        },
        status: {
          online: "var(--color-status-online)",
        },
      },
      borderRadius: {
        DEFAULT: "0.75rem",
        md: "1rem",
        lg: "1.25rem",
        xl: "1.75rem",
        "2xl": "2rem",
        full: "9999px",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Geist", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
