/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        jet: {
          DEFAULT: '#0A0A0A',
          800: '#121212',
          700: '#1A1A1A',
          600: '#242424',
        },
        cerulean: {
          DEFAULT: '#007BA7',
          bright: '#0E9AD6',
          dark: '#005E80',
          tint: '#B3DEEF',
        },
        neon: {
          DEFAULT: '#FF2D95',
          dark: '#CC1F73',
          tint: '#FFD3E9',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
