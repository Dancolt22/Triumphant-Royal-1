/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: { 50: '#FFF9E6', 100: '#FFF0BF', 200: '#FFE699', 300: '#FFDC73', 400: '#FFD24D', 500: '#D4AF37', 600: '#B8960F', 700: '#8C720B', 800: '#604E08', 900: '#342A04' },
        church: { red: '#B22222', dark: '#1A1A2E', light: '#FAFAFA' },
      },
      fontFamily: { display: ['"Cormorant Garamond"', 'Georgia', 'serif'], body: ['Inter', 'system-ui', 'sans-serif'] },
      animation: { 'fade-in': 'fadeIn 0.6s ease-out', 'slide-up': 'slideUp 0.6s ease-out', 'glow': 'glow 3s ease-in-out infinite alternate', 'shimmer': 'shimmer 8s ease-in-out infinite' },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        glow: { '0%': { textShadow: '0 0 10px rgba(212,175,55,0.3)' }, '100%': { textShadow: '0 0 25px rgba(212,175,55,0.7)' } },
        shimmer: { '0%, 100%': { opacity: '0.4' }, '50%': { opacity: '0.8' } },
      },
    },
  },
  plugins: [],
};
