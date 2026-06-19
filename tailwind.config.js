/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        night: '#05070d',
        carbon: '#0b1018',
        steel: '#96a3b7',
        electric: '#2276ff',
        aqua: '#00d5ff',
        mint: '#4be0b5',
        amber: '#f5d06f',
      },
      boxShadow: {
        glow: '0 0 32px rgba(34, 118, 255, 0.32)',
        soft: '0 24px 80px rgba(0, 0, 0, 0.42)',
      },
    },
  },
  plugins: [],
};
