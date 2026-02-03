/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#3b82f6', // A slightly lighter blue for dark mode
        'brand-yellow': '#fde047', // Bright yellow for highlights
      }
    },
  },
  plugins: [],
}