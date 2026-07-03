/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          deep: "#0B3D3A",
          DEFAULT: "#146B65",
          light: "#1E8C84"
        },
        mango: "#F4A300",
        coral: "#FF5A45",
        sand: "#FAF3E7",
        ink: "#12211F"
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "jeepney-stripe":
          "repeating-linear-gradient(90deg, #FF5A45 0 6%, #F4A300 6% 12%, #146B65 12% 18%, #FAF3E7 18% 24%)"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" }
        },
        pulse-dot: {
          "0%, 100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.4, transform: "scale(0.8)" }
        }
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "pulse-dot": "pulse-dot 1.6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
