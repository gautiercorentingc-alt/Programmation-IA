/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#1A1A2E',
        surface: '#16213E',
        surfaceElevated: '#0F3460',
        textPrimary: '#E0E0E0',
        textSecondary: '#9E9E9E',
        go: '#00C896',
        attention: '#FFB300',
        nogo: '#FF4444',
        unchecked: '#2D2D2D',
        border: '#333355',
      },
    },
  },
  plugins: [],
};
