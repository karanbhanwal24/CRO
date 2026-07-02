/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        mist: "#eef2ff",
        coral: "#ff7a59",
        gold: "#f5b700",
        mint: "#0f766e",
      },
      boxShadow: {
        glow: "0 20px 60px rgba(17, 24, 39, 0.14)",
      },
    },
  },
  plugins: [],
};
