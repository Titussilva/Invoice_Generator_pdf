/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['DM Serif Display', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        ink: {
          50: '#f7f6f3',
          100: '#ede9e1',
          200: '#d8d0c0',
          300: '#bfb09a',
          400: '#a49070',
          500: '#8c7458',
          600: '#735d45',
          700: '#5c4837',
          800: '#3d2f23',
          900: '#1e1510',
        },
        paper: {
          50: '#fdfcfa',
          100: '#f9f7f2',
          200: '#f2ede3',
          300: '#e8e0d0',
        },
        accent: {
          400: '#e8a020',
          500: '#d4880a',
          600: '#b87208',
        }
      }
    }
  },
  plugins: [],
}