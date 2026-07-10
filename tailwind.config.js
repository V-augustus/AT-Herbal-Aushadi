/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brandGreen: '#0B2211', // Dark green background from your screenshot
        brandGold: '#E6A33C', // The "Order Now" button color
      }
    },
  },
  plugins: [],
}