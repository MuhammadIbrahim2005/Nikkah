/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { slate: '#6f84a3', ink: '#2c2f3f', blush: '#ee9bbf', mist: '#e4e9f5' },
    },
  },
  plugins: [],
}
