/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#FAF9FC',
        primary: {
          DEFAULT: '#6D28D9',
          hover: '#5B21B6',
        },
        accent: '#C026D3',
        'risk-low': '#16A34A',
        'risk-medium': '#D97706',
        'risk-high': '#DC2626',
        'card-border': '#EDE9FE',
        'violet-tint': '#F5F3FF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 6px -1px rgb(109 40 217 / 0.06), 0 2px 4px -2px rgb(109 40 217 / 0.06)',
      },
    },
  },
  plugins: [],
};
