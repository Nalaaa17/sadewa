/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'desa-dark': '#02253d',   // Biru Tua
        'desa-slate': '#2f496e',  // Biru Keabuan
        'desa-blue': '#94afc9',   // Biru Muda
        'desa-beige': '#c2b2a3',  // Beige/Coklat Muda
        'desa-light': '#f8f7f3',  // Putih Tulang
      },
    },
  },
  plugins: [],
}