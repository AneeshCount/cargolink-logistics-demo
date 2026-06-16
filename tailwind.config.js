/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b1220',       // near-black navy
        navy: '#0f2a4a',
        brand: { DEFAULT: '#1d6fe0', dark: '#0b4fb0', light: '#4d97ff' },
        accent: '#f59e0b',    // amber highlight
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
