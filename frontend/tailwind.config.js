/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0A0A1F",   // page background
          card: "#15152E",      // card surfaces
          elevated: "#1D1D3D",  // elevated / pressed surfaces
        },
        accent: {
          cyan: "#22D3EE",
          purple: "#8B7CF6",
          violet: "#6D5DFB",
        },
        status: {
          safe: "#34D399",
          warning: "#FBBF24",
          danger: "#FF4757",
        },
        text: {
          primary: "#F5F5FF",
          secondary: "#9797B8",
          muted: "#6B6B8F",
        },
      },
      fontFamily: {
        display: ["'Sora'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #22D3EE 0%, #6D5DFB 100%)",
        "danger-gradient": "radial-gradient(circle, #FF6B7A 0%, #FF3B5C 60%, #C81E3A 100%)",
      },
      boxShadow: {
        glow: "0 0 24px rgba(139, 124, 246, 0.35)",
        "glow-cyan": "0 0 24px rgba(34, 211, 238, 0.35)",
      },
    },
  },
  plugins: [],
};
