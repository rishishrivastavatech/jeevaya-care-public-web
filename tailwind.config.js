/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#0F4C81',
          teal: '#00A896',
          surface: '#F8FAFC',
        },
      },
    },
  },
  plugins: [],
};
