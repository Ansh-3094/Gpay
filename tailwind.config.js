/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: 'var(--surface)',
        soft: 'var(--surface-soft)',
        ink: 'var(--text)',
        muted: 'var(--muted)',
        brand: 'var(--blue)',
      },
    },
  },
  plugins: [],
}
