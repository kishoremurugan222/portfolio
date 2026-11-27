/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: '#0B0B0B',
          surface: '#121212',
          elevated: '#171717',
          card: '#141414',
          border: '#262626',
          borderLight: '#333333'
        },
        accent: {
          DEFAULT: '#C9A96E',
          light: '#DEC18C',
          dark: '#A6884F',
          muted: 'rgba(201, 169, 110, 0.12)'
        },
        content: {
          primary: '#F5F5F5',
          secondary: '#A1A1A1',
          muted: '#737373'
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif']
      }
    },
  },
  plugins: [],
}
