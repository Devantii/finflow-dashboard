/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c2d3ff',
          300: '#94aeff',
          400: '#6080ff',
          500: '#3d5af1',
          600: '#2a3de8',
          700: '#2130d4',
          800: '#2029ab',
          900: '#1e2887',
        },
        surface: {
          950: '#080b14',
          900: '#0d1017',
          800: '#111622',
          700: '#161d2e',
          600: '#1c2540',
          500: '#232f52',
          400: '#2d3d66',
        },
        accent: {
          green: '#10e8a4',
          red: '#ff5572',
          yellow: '#ffd166',
          purple: '#b57bee',
          blue: '#4db6ff',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.4s ease forwards',
        'slide-down': 'slideDown 0.3s ease forwards',
        'scale-in': 'scaleIn 0.2s ease forwards',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      boxShadow: {
        'glow': '0 0 20px rgba(61, 90, 241, 0.25)',
        'glow-green': '0 0 20px rgba(16, 232, 164, 0.2)',
        'glow-red': '0 0 20px rgba(255, 85, 114, 0.2)',
        'card': '0 4px 24px rgba(0,0,0,0.3)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.4)',
      }
    },
  },
  plugins: [],
}
