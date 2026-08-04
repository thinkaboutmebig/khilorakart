/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          burgundy: "#5B1E31",
          gold: "#D4AF37",
          charcoal: "#1F2022",
          cream: "#FAF8F5",
          soft: "#FFFDFB",
          rose: "#F5EFEB"
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'serif'],
        sans: ['"Inter"', '"Outfit"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
