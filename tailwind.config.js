/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        backgroundImage: {
          'footer-gradient': 'linear-gradient(to right,rgb(122, 2, 2),rgb(205, 9, 9))', // Custom red-to-yellow gradient
        },
        colors: {
          'navy': {
            900: '#001F3F',
          },
          'yellow': {
            900: '#E1A122',
          },
          'maroon': {
            900: '#B10008',
          }
        }
      },
      fontFamily: {
        sans: ['Graphik', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }], // Extra small
        sm: ['0.875rem', { lineHeight: '1.25rem' }], // Small
        base: ['1rem', { lineHeight: '1.5rem' }], // Base size
        lg: ['1.125rem', { lineHeight: '1.75rem' }], // Large
        xl: ['1.25rem', { lineHeight: '1.75rem' }], // Extra large
        '2xl': ['1.5rem', { lineHeight: '2rem' }], // 2x Extra large
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 3x Extra large
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }], // 4x Extra large
        '5xl': ['3rem', { lineHeight: '1' }], // 5x Extra large
        '6xl': ['3.75rem', { lineHeight: '1' }], // 6x Extra large
        '7xl': ['4.5rem', { lineHeight: '1' }], // 7x Extra large
        '8xl': ['6rem', { lineHeight: '1' }], // 8x Extra large
        '9xl': ['8rem', { lineHeight: '1' }], // 9x Extra large
        custom: ['2.5rem', { lineHeight: '3rem' }], // Custom size example
      },
    },
    plugins: [],
  }