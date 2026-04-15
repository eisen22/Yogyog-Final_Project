/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ["'DM Sans'", "sans-serif"],
        serif: ["'DM Serif Display'", "serif"],
      },
      colors: {
        sage: {
          50:  '#EEF4EE',
          100: '#D4E8D6',
          200: '#B8D4BB',
          400: '#7A9E7E',
          600: '#4A6E4E',
          800: '#2E4A31',
        },
      },
    },
  },
  plugins: [],
};
