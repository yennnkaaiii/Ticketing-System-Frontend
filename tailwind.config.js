/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#b3cdff',
          300: '#82adff',
          400: '#4d84ff',
          500: '#215bf0',
          600: '#1745c4',
          700: '#14369b',
          800: '#122d7d',
          900: '#122763',
        },
        status: {
          open: '#6366f1',
          assigned: '#f59e0b',
          progress: '#3b82f6',
          qa: '#a855f7',
          done: '#22c55e',
        },
        priority: {
          low: '#22c55e',
          medium: '#eab308',
          high: '#f97316',
          critical: '#ef4444',
        },
        surface: {
          DEFAULT: '#ffffff',
          muted: '#f5f7fb',
          border: '#e4e8f0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(16, 24, 40, 0.06), 0 1px 3px 0 rgba(16, 24, 40, 0.10)',
      },
    },
  },
  plugins: [],
};
