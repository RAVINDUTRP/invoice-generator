/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#1b2f5e', 700: '#14234a' },
        gold: { DEFAULT: '#d9a21b', 600: '#b9870f' },
      },
      fontFamily: {
        sans: ['Poppins', 'Noto Sans Sinhala', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
