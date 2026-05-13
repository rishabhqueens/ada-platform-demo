/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ada: {
          purple: '#6B45FF',
          'purple-hover': '#5B35EF',
          'purple-light': '#EDE9FF',
          dark: '#111111',
        },
      },
    },
  },
  plugins: [],
}
