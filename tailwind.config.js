/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'brand-green': '#2979FF',
        'brand-dark': '#1B1C1B', // rgb(27, 28, 27)
        'brand-light': '#F3F1EB', // rgb(243, 241, 235)
        'brand-gray': '#86847E',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        handwriting: ['"Reenie Beanie"', 'cursive'],
      },
    },
  },
  plugins: [],
}