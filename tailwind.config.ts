import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        canvas: "var(--bg)",
        surface: "var(--bg-elevated)",
        surfaceHover: "var(--bg-hover)",
        ink: "var(--ink)",
        secondary: "var(--ink-secondary)",
        muted: "var(--ink-muted)",
        rule: "var(--rule)",
        accent: "var(--accent)",
        accentInk: "var(--accent-ink)",
      },
    },
  },
} satisfies Config;
