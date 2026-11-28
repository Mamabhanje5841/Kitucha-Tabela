/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#254B32',
          dark: '#1A3624',
          light: '#336443'
        },
        cream: {
          DEFAULT: '#F4E8CE',
          light: '#FAF3E4',
          dark: '#E7D4AE'
        },
        earth: {
          DEFAULT: '#9B6B38',
          dark: '#7A5228',
          light: '#B5834E'
        },
        offwhite: '#FFFDF7',
        gold: {
          DEFAULT: '#D6A64F',
          light: '#E3BE76',
          dark: '#B88934'
        }
      },
      fontFamily: {
        devanagari: ['"Noto Sans Devanagari"', '"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Cormorant Garamond"', '"Noto Sans Devanagari"', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(37, 75, 50, 0.08)',
        card: '0 14px 36px -14px rgba(37, 75, 50, 0.12)',
        gold: '0 8px 24px -8px rgba(214, 166, 79, 0.35)'
      }
    }
  },
  plugins: []
};
