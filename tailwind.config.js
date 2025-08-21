/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // INFOR Brand Colors
        'infor-navy': '#1a365d',
        'infor-dark-blue': '#2c5282',
        'infor-blue': '#3182ce',
        'infor-light-blue': '#63b3ed',
        'infor-gold': '#d69e2e',
        'infor-light-gold': '#f6e05e',
        'infor-gray': '#4a5568',
        'infor-light-gray': '#e2e8f0',
        'infor-white': '#ffffff',
      },
      fontFamily: {
        'infor': ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'infor-gradient': 'linear-gradient(135deg, #1a365d 0%, #2c5282 100%)',
      },
    },
  },
  plugins: [],
}