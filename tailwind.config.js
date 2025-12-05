/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/client/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ouija-purple': '#4a148c',
        'ouija-amber': '#fbbf24',
      },
      fontFamily: {
        'serif': ['Georgia', 'serif'],
      },
      animation: {
        'flicker': 'flicker 2s infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}
