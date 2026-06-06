/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#FAF3E7',
          100: '#F5E6D3',
          200: '#E8D4B8',
          300: '#C9A961',
          400: '#B8915A',
          500: '#8B5E3C',
          600: '#6F4E37',
          700: '#5C4033',
          800: '#3E2723',
          900: '#2C1810',
        },
        cream: {
          DEFAULT: '#FAF3E7',
          dark: '#F5E6D3',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px rgba(60, 40, 20, 0.08)',
        card: '0 8px 30px rgba(60, 40, 20, 0.12)',
        glow: '0 0 0 4px rgba(201, 169, 97, 0.35)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out both',
        'fade-in-up': 'fadeInUp 0.6s ease-out both',
        'slide-up': 'slideUp 0.6s ease-out both',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-ring': 'pulseRing 3s ease-in-out infinite',
        steam: 'steam 2.4s ease-in-out infinite',
        blob: 'blob 14s ease-in-out infinite',
        twinkle: 'twinkle 2.6s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        'heart-pop': 'heartPop 0.5s ease-out',
        'best-glow': 'bestGlow 2.5s ease-in-out infinite',
        'best-pulse': 'bestPulse 2.5s ease-in-out infinite',
        'count-up': 'countUp 0.5s ease-out both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(8deg)' },
        },
        pulseRing: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201, 169, 97, 0.45)' },
          '50%': { boxShadow: '0 0 0 14px rgba(201, 169, 97, 0)' },
        },
        steam: {
          '0%': { transform: 'translateY(0) scaleX(1)', opacity: '0' },
          '15%': { opacity: '0.6' },
          '50%': { transform: 'translateY(-12px) scaleX(0.7)', opacity: '0.5' },
          '100%': { transform: 'translateY(-24px) scaleX(1.2)', opacity: '0' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.08)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1.1) rotate(15deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        heartPop: {
          '0%': { transform: 'scale(1)' },
          '30%': { transform: 'scale(1.35)' },
          '60%': { transform: 'scale(0.85)' },
          '100%': { transform: 'scale(1)' },
        },
        bestGlow: {
          '0%, 100%': { boxShadow: 'inset 0 0 0 0 rgba(201, 169, 97, 0)' },
          '50%': { boxShadow: 'inset 0 0 0 1px rgba(201, 169, 97, 0.35)' },
        },
        bestPulse: {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(251, 191, 36, 0.4)' },
          '50%': { transform: 'scale(1.03)', boxShadow: '0 0 0 4px rgba(251, 191, 36, 0)' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'scale(0.5) translateY(8px)' },
          '60%': { opacity: '1', transform: 'scale(1.1) translateY(0)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
