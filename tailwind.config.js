/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cafe-brown': '#8B4513',
        'cafe-light': '#D2B48C',
        'cafe-cream': '#F5F5DC',
        'cafe-dark': '#654321',
      },
    },
  },
  plugins: [],
}