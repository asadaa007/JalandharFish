/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ocean: "#0F4C81",
        "ocean-deep": "#0A3358",
        aqua: "#1FA5A5",
        fry: "#F4A300",
        cream: "#FFF8EE",
        ink: "#1A1A1A",
        abyss: "#08233D",
      },
      fontFamily: {
        display: ['"Fraunces"', "serif"],
        serif: ['"Playfair Display"', "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        urdu: ['"Noto Nastaliq Urdu"', "serif"],
      },
      backgroundImage: {
        "ocean-gradient": "linear-gradient(135deg, #0F4C81 0%, #1FA5A5 100%)",
        "fry-gradient": "linear-gradient(135deg, #F4A300 0%, #FF7A00 100%)",
        "aqua-gradient": "linear-gradient(135deg, #1FA5A5 0%, #0F4C81 100%)",
        "deep-fade":
          "linear-gradient(to bottom, rgba(8,35,61,0) 0%, rgba(8,35,61,0.95) 100%)",
      },
      boxShadow: {
        ocean: "0 18px 40px -12px rgba(15, 76, 129, 0.45)",
        aqua: "0 0 32px rgba(31, 165, 165, 0.35)",
        fry: "0 0 30px rgba(244, 163, 0, 0.4)",
        "fry-lg": "0 0 60px rgba(244, 163, 0, 0.5)",
        soft: "0 24px 60px -20px rgba(10, 51, 88, 0.25)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        bubble: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0" },
          "10%": { opacity: "0.7" },
          "100%": { transform: "translateY(-240px) scale(1.3)", opacity: "0" },
        },
        sway: {
          "0%, 100%": { transform: "translateX(0) rotate(0deg)" },
          "50%": { transform: "translateX(10px) rotate(2deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        steam: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0.5" },
          "50%": { opacity: "0.25" },
          "100%": { transform: "translateY(-120px) scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        bubble: "bubble 6s ease-in infinite",
        sway: "sway 6s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite",
        "pulse-ring": "pulse-ring 1.8s ease-out infinite",
        steam: "steam 6s ease-out infinite",
      },
    },
  },
  plugins: [],
};
