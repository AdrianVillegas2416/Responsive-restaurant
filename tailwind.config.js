/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nobu-black': '#0a0a0a',
        'nobu-dark': '#1a1a1a',
        'nobu-grey': '#2a2a2a',
        'nobu-gold': '#d4af37',
        'nobu-light-gold': '#e5c158',
        'nobu-cream': '#f5f5f0',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
