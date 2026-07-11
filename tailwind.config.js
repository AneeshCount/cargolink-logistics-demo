/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0e1420',      // chassis black-navy
        deck: '#141c2c',     // raised dark surface
        steel: '#5b6472',    // secondary text on light
        mist: '#98a0ac',     // muted
        line: '#e5e3dc',     // hairlines on light
        paper: '#f7f6f2',    // page plane
        card: '#ffffff',
        brand: { DEFAULT: '#e8551c', dark: '#c64312', tint: '#fdeee6' },  // signal orange
        good: '#0f8a4c',
        danger: '#d03b3b',
      },
      fontFamily: {
        display: ['Archivo', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
