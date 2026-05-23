/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Clash Display"', 'system-ui', 'sans-serif'],
        sans: ['"Satoshi"', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Warm luxury base
        ivory: '#FCFAF5',
        cream: '#F4ECDF',
        sand: '#E9DCC6',
        graphite: '#1C1A17',
        charcoal: '#28241F',
        ink: '#0C0B0A',
        // Accent — glowing orange family
        orange: {
          DEFAULT: '#FF7A1A',
          soft: '#FF8A33',
          glow: '#FF9D45',
        },
        amber: {
          DEFAULT: '#FFB23E',
          electric: '#FFC861',
        },
        champagne: '#E6C690',
        gold: '#D4AF6A',
        peach: '#FFC9A3',
        // AI palette
        neon: '#46C8FF',
        holo: '#B98CFF',
        neural: '#5EEAD4',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.04), 0 18px 50px -12px rgba(255,122,26,0.45)',
        'glow-amber': '0 18px 60px -14px rgba(255,178,62,0.55)',
        'glow-neon': '0 0 40px -4px rgba(70,200,255,0.55)',
        'glow-holo': '0 0 50px -6px rgba(185,140,255,0.5)',
        soft: '0 22px 60px -22px rgba(28,26,23,0.45)',
        card: '0 12px 40px -16px rgba(28,26,23,0.28)',
        inset: 'inset 0 1px 0 0 rgba(255,255,255,0.55)',
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        breathe: {
          '0%,100%': { transform: 'scale(1)', opacity: '0.85' },
          '50%': { transform: 'scale(1.08)', opacity: '1' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-120%)' },
          '100%': { transform: 'translateY(120%)' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.8)', opacity: '0.7' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        drift: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(6%,-8%) scale(1.1)' },
          '66%': { transform: 'translate(-7%,5%) scale(0.95)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        breathe: 'breathe 7s ease-in-out infinite',
        shimmer: 'shimmer 2.2s infinite',
        scanline: 'scanline 2.4s ease-in-out infinite',
        spinSlow: 'spinSlow 14s linear infinite',
        pulseRing: 'pulseRing 2.6s ease-out infinite',
        drift: 'drift 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
