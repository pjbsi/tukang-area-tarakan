/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: "#111214",
          900: "#17181b",
          850: "#1c1e22",
          800: "#22252a",
          700: "#2c3036",
          600: "#3a3f47",
        },
        terracotta: {
          400: "#f08a4b",
          500: "#e8732a",
          600: "#d95f1a",
          700: "#b34d15",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
