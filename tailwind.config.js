/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        fire: { 50: '#fef2f0', 100: '#fde2dd', 200: '#fccac2', 300: '#f9a598', 400: '#f47563', 500: '#eb4d38', 600: '#d93525', 700: '#b62a1d', 800: '#97261c', 900: '#7e251e', 950: '#450e0b' },
        ember: { 50: '#fef2f0', 100: '#fde2dd', 200: '#fccac2', 300: '#f9a598', 400: '#f47563', 500: '#eb4d38', 600: '#d93525', 700: '#b62a1d', 800: '#97261c', 900: '#7e251e', 950: '#450e0b' },
        smoke: { 50: '#f6f6f6', 100: '#e7e7e7', 200: '#d1d1d1', 300: '#b0b0b0', 400: '#888888', 500: '#6d6d6d', 600: '#5d5d5d', 700: '#4f4f4f', 800: '#454545', 900: '#3d3d3d', 950: '#1a1a1a' },
        charcoal: { 900: '#0d0d0d', 800: '#141414', 700: '#1a1a1a', 600: '#222222' },
      },
      fontFamily: {
        display: ['MADE Tommy Soft', 'sans-serif'],
        body: ['MADE Tommy Soft', 'sans-serif'],
        accent: ['MADE Tommy Soft', 'sans-serif'],
      },
      animation: {
        'smoke': 'smoke 8s ease-in-out infinite',
        'flame': 'flame 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        smoke: { '0%, 100%': { opacity: '0.3', transform: 'translateY(0) scale(1)' }, '50%': { opacity: '0.6', transform: 'translateY(-20px) scale(1.1)' } },
        flame: { '0%, 100%': { opacity: '0.8', transform: 'scaleY(1)' }, '50%': { opacity: '1', transform: 'scaleY(1.1)' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        glow: { '0%, 100%': { boxShadow: '0 0 20px rgba(235,77,56,0.3)' }, '50%': { boxShadow: '0 0 40px rgba(235,77,56,0.6)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
