/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff0f5",
          100: "#ffe0eb",
          200: "#ffb3cf",
          300: "#ff80ae",
          400: "#ff4d8d",
          500: "#ff1a6c",
          600: "#cc0055",
          700: "#990040",
          800: "#66002b",
          900: "#330015",
        },
        rose: {
          light: "#fff0f5",
          DEFAULT: "#f9a8c9",
          dark: "#e06b9a",
        },
        cream: "#fffaf8",
        charcoal: "#2d2d2d",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-playfair)", "serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 4px 24px 0 rgba(255,180,210,0.15)",
        card: "0 2px 16px 0 rgba(220,120,160,0.12)",
        "card-hover": "0 8px 32px 0 rgba(220,120,160,0.22)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
