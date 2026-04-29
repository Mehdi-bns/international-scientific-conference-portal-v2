/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F2744",
        secondary: "#1F8A8A",
        accent: "#D9A441",
        background: "#F8F9FA",
        surface: "#FFFFFF",
        muted: "#EDEEEF",
        line: "#E1E3E4",
        ink: "#191C1D",
        soft: "#777779",
        success: "#1C7C54",
        warning: "#D18A00",
      },
      fontFamily: {
        headline: ["Manrope", "sans-serif"],
        body: ["Manrope", "sans-serif"],
        label: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        panel: "0 20px 40px rgba(0, 18, 41, 0.08)",
      },
      borderRadius: {
        panel: "24px",
      },
    },
  },
  plugins: [],
};
