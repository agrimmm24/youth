/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html","./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eef6ff",
          100: "#d9ecff",
          200: "#b0d6ff",
          300: "#88c0ff",
          400: "#5ea8ff",
          500: "#2e8bff",
          600: "#1f6cd1",
          700: "#164e99",
          800: "#10396f",
          900: "#0a264a"
        }
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.08)"
      }
    },
  },
  plugins: [],
}
