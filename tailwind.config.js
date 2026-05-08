/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
    "./*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}