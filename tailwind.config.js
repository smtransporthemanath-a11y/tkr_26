/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '3rem',
        '2xl': '4rem',
      },
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
        },
        rose: {
          50:  '#fff1f5',
          100: '#ffe4ec',
          200: '#fecdd6',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
        },
        violet: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
        risk: {
          green:  '#22c55e',
          yellow: '#eab308',
          orange: '#f97316',
          red:    '#ef4444',
        },
        ink: {
          50:  '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        }
      },
      backgroundImage: {
        'hero-mesh':
          'radial-gradient(at 20% 20%, rgba(56,189,248,0.25) 0, transparent 50%), radial-gradient(at 80% 10%, rgba(249,168,212,0.30) 0, transparent 50%), radial-gradient(at 60% 80%, rgba(167,139,250,0.22) 0, transparent 50%)',
        'brand-gradient': 'linear-gradient(135deg, #38bdf8 0%, #a78bfa 50%, #f9a8d4 100%)',
        'button-gradient': 'linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 50%, #ec4899 100%)',
      },
      boxShadow: {
        'soft': '0 10px 40px -12px rgba(56,189,248,0.25)',
        'soft-rose': '0 10px 40px -12px rgba(249,168,212,0.35)',
        'glow': '0 0 0 4px rgba(56,189,248,0.15)',
        'card': '0 20px 60px -20px rgba(15,23,42,0.12)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'blob': 'blob 14s infinite ease-in-out',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2.4s ease-in-out infinite',
        'fade-up': 'fade-up 0.5s ease-out both',
      },
      keyframes: {
        blob: {
          '0%,100%': { transform: 'translate(0px,0px) scale(1)' },
          '33%':     { transform: 'translate(40px,-30px) scale(1.08)' },
          '66%':     { transform: 'translate(-30px,30px) scale(0.95)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        'glow-pulse': {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(239,68,68,0.5)' },
          '50%':     { boxShadow: '0 0 0 18px rgba(239,68,68,0)' },
        },
        'fade-up': {
          '0%':   { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
};
