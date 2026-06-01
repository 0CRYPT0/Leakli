/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { mono: ['var(--font-jetbrains-mono)', 'monospace'] },
    },
  },
  plugins: [],
}

module.exports = config
