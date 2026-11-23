/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        deepEmerald: '#06281E',
        forestGreen: '#0A362A',
        champagneGold: '#D4AF37',
        goldLight: '#F3D06B',
        ivory: '#FAF7F0',
        emeraldAccent: '#0D9488',
        goldAccent: '#D97706',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Cinzel', 'Georgia', 'serif'],
      },
      boxShadow: {
        'glass': '0 8px 30px rgba(0, 0, 0, 0.04)',
        'glass-hover': '0 20px 40px rgba(13, 148, 136, 0.08)',
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.35)',
        'gold-hover': '0 0 35px rgba(243, 208, 107, 0.45)',
        'glow-emerald': '0 0 25px rgba(16, 185, 129, 0.25)',
        'glow-amber': '0 0 20px rgba(217, 119, 6, 0.25)',
      },
      animation: {
        'ken-burns': 'kenburns 25s ease infinite alternate',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-particle': 'particle 8s ease-in-out infinite',
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        particle: {
          '0%': { transform: 'translateY(0) translateX(0) scale(1)', opacity: '0.4' },
          '50%': { transform: 'translateY(-30px) translateX(15px) scale(1.2)', opacity: '0.85' },
          '100%': { transform: 'translateY(0) translateX(0) scale(1)', opacity: '0.4' },
        }
      }
    },
  },
  plugins: [],
}
