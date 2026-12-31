import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        deep: '#140a1e',
        plum: '#221333',
        cream: '#f7eef7',
        blush: {
          100: '#fdeef5',
          200: '#fbd9e9',
          300: '#f8bcd8',
          400: '#f48fbf',
          500: '#ec6ba6',
          600: '#d94d8a',
        },
        lav: {
          200: '#e3d5fb',
          300: '#c9b2f4',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#6d3fd4',
        },
        gold: {
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
        },
        mint: '#7ef0c9',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        script: ['Great Vibes', 'cursive'],
      },
      animation: {
        'fade-up': 'fade-slide-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        shimmer: 'shimmer 4s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
