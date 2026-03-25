/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#131314',
        surface: '#1b1b1c',
        'surface-elevated': '#2a2a2b',
        'surface-lowest': '#0e0e0f',
        primary: '#b4c5ff',
        'primary-strong': '#2563eb',
        secondary: '#4bdeac',
        'secondary-strong': '#04b98a',
        text: '#e5e2e3',
        'text-muted': '#c3c6d7',
        muted: '#2a2a2b',
        border: '#2a2a2b',
        'outline-variant': '#353436',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'editorial': '-0.02em',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
