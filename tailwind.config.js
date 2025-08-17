/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#7C3AED",
        primaryDark: "#6D28D9",
        accent: "#F59E0B",
        bg: "#0F1021",
        card: "#1C1D36",
        text: "#F8FAFC",
        muted: "#A5B4FC"
      },
      boxShadow: {
        soft: "0 8px 30px rgba(124,58,237,0.25)"
      }
    },
  },
  plugins: [],
}
