/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        inkLight: "rgb(var(--color-ink-light) / <alpha-value>)",
        brass: "rgb(var(--color-brass) / <alpha-value>)",
        brassLight: "rgb(var(--color-brass-light) / <alpha-value>)",
        parchment: "rgb(var(--color-parchment) / <alpha-value>)",
        slate: "rgb(var(--color-slate) / <alpha-value>)",
        success: "rgb(var(--color-success) / <alpha-value>)",
        warn: "rgb(var(--color-warn) / <alpha-value>)",
        danger: "rgb(var(--color-danger) / <alpha-value>)",
        // Maps to white in dark mode, black in light mode
        // so border-white/10 = subtle dark border in light mode
        white: "rgb(var(--color-overlay) / <alpha-value>)",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
