/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Barlow Condensed', 'sans-serif'],
        body: ['Barlow', 'sans-serif'],
      },
      colors: {
        red: {
          500: '#DC2626',
          600: '#b91c1c',
        },
        dark: {
          900: '#0a0c10',
          800: '#111318',
          700: '#181c24',
          600: '#1e2330',
        }
      },
    },
  },
  plugins: [],
}
