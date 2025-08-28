export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        brand: { DEFAULT: "#0ea5e9", 600: "#0284c7", 700: "#0369a1" }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(14,165,233,0.3), 0 10px 30px rgba(14,165,233,0.15)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Helvetica", "Arial"]
      }
    }
  },
  plugins: []
};