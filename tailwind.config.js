/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0f172a',
          navyLight: '#1e293b',
          navyBorder: '#334155',
          blueDark: '#1e40af',
          blue: '#2563eb',
          blueLight: '#3b82f6',
          cyan: '#06b6d4',
          emerald: '#10b981',
          teal: '#14b8a6',
        }
      },
      boxShadow: {
        '3d': '0 10px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.1)',
        '3d-hover': '0 20px 35px -5px rgba(37, 99, 235, 0.18), 0 10px 15px -5px rgba(15, 23, 42, 0.1)',
        '3d-card': '0 12px 30px -10px rgba(15, 23, 42, 0.08), 0 4px 6px -2px rgba(15, 23, 42, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
        'glow-cyan': '0 0 20px rgba(6, 182, 212, 0.35)',
        'glow-blue': '0 0 20px rgba(37, 99, 235, 0.35)',
      }
    },
  },
  plugins: [],
}
