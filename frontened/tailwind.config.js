/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary':'#00C7BE',
        'secondary':'#989ca1',
        'blackBG': '#FFFFFE',
        'favorite': '#FF5841'

      },
      fontFamily: {
          'primary' :["Montserrat", "sans-serif"],
          'secondary': ["Nunito Sans",' sans-serif']
      }
    },
  },
  plugins: [],
}

