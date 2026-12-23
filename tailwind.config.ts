import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        q: {
          bg: "#07080a",
          surface: "#0d0d0d",
          "surface-glass": "rgba(13, 13, 13, 0.92)",
          "surface-translucent": "rgba(13, 13, 13, 0.72)",
          "surface-elevated": "rgba(20, 20, 24, 0.88)",
          border: "rgba(255, 255, 255, 0.18)",
          "border-subtle": "rgba(255, 255, 255, 0.09)",
          "border-hairline": "rgba(255, 255, 255, 0.12)",
          "border-strong": "rgba(255, 255, 255, 0.24)",
          text: "#f4f4f6",
          muted: "#9c9c9d",
          subtle: "#6e6e73",
          accent: "#ff6161",
          "accent-soft": "#ff9999",
          warning: "#ffc533",
          success: "#59d499",
          state: {
            listening: "#ff6161",
            thinking: "#cdcdcd",
            speaking: "#ff9999",
            notice: "#ffc533",
          },
          cursor: {
            fill: "#121216",
            rim: "rgba(255, 255, 255, 0.92)",
          },
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          '"Google Sans"',
          '"Segoe UI Variable"',
          '"Segoe UI"',
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          '"Google Sans Code"',
          "ui-monospace",
          '"Cascadia Code"',
          '"SFMono-Regular"',
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      borderRadius: {
        pill: "999px",
        card: "12px",
        button: "8px",
        inner: "10px",
      },
      boxShadow: {
        "glass-pill":
          "0 12px 36px -8px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.06) inset, 0 1px 0 rgba(255, 255, 255, 0.14) inset",
        "glass-card":
          "0 10px 32px -12px rgba(0, 0, 0, 0.55), 0 1px 0 rgba(255, 255, 255, 0.08) inset",
        "glass-elevated":
          "0 24px 64px -16px rgba(0, 0, 0, 0.72), 0 1px 0 rgba(255, 255, 255, 0.12) inset",
        "accent-subtle":
          "0 0 0 1px rgba(255, 97, 97, 0.24), 0 8px 28px -8px rgba(255, 97, 97, 0.24)",
      },
      backdropBlur: {
        glass: "20px",
        pill: "24px",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.22, 1, 0.36, 1)",
        calm: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      backgroundImage: {
        "aurora-hero":
          "radial-gradient(60% 45% at 50% 0%, rgba(255, 97, 97, 0.11) 0%, rgba(244, 244, 246, 0.04) 40%, rgba(7, 8, 10, 0) 75%)",
        "aurora-soft":
          "radial-gradient(50% 40% at 50% 50%, rgba(244, 244, 246, 0.05) 0%, rgba(255, 97, 97, 0.04) 38%, rgba(7, 8, 10, 0) 75%)",
      },
    },
  },
  plugins: [],
};

export default config;
