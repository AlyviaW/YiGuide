/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'yin': '#1a1a1a',
        'yang': '#f8f8f8',
      },
      backgroundImage: {
        'taiji': 'radial-gradient(circle at 30% 30%, #1a1a1a 0%, #4a4a4a 35%, #f8f8f8 70%, #ffffff 100%)',
      }
    },
  },
  plugins: [],
}