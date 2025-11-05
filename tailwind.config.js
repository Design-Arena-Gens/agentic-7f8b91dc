/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#F2F6FF",
          100: "#E6EEFF",
          200: "#C6DAFF",
          300: "#96BAFF",
          400: "#5F96FF",
          500: "#2F76FF",
          600: "#1E5BDB",
          700: "#1643A8",
          800: "#0F2E75",
          900: "#0A1F4D"
        }
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(1200px 600px at 70% -200px, rgba(47,118,255,0.18), transparent), radial-gradient(800px 400px at 0% -200px, rgba(95,150,255,0.12), transparent)'
      }
    },
  },
  plugins: [],
};
