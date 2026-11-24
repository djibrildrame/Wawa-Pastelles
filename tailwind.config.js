/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        chocolat: "#4A2C1A",
        creme: "#F6EBDD",
        dore: "#C98A3B",
        rose: "#E8CFC6",
        whatsapp: "#168B43",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        script: ["Dancing Script", "cursive"],
      },
    },
  },
  plugins: [],
};
