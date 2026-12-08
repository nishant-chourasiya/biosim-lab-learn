/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lab: {
          bg: '#0B1120',
          card: '#111827',
          surface: '#162033',
          border: '#1E293B',
          cyan: '#06B6D4',
          emerald: '#10B981',
          coral: '#F43F5E',
          amber: '#F59E0B',
          violet: '#8B5CF6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
