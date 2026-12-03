/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'warm-off-white': '#FAF8F5',
      },
      fontFamily: {
        serif: ['IRANSans', '"Cormorant Garamond"', 'serif'],
        sans: ['IRANSans', 'Inter', 'sans-serif'],
        cormorant: ['"Cormorant Garamond"', 'IRANSans', 'serif'],
        inter: ['IRANSans', 'Inter', 'sans-serif'],
        nazanin: ['"B Nazanin"', 'Nazanin', 'IRANSans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
