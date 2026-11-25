/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Islamic Tech Color Palette
        forest: {
          DEFAULT: '#09291F',
          900: '#061D16',
          800: '#09291F',
          700: '#103D30',
        },
        emeraldDark: {
          DEFAULT: '#164B3B',
          800: '#164B3B',
          700: '#1C5B49',
          600: '#23735D',
        },
        ivory: {
          DEFAULT: '#F5F1E8',
          50: '#FDFBF7',
          100: '#F9F6F0',
          200: '#F5F1E8',
          300: '#E8E2D5',
          400: '#D9D0C1',
        },
        gold: {
          DEFAULT: '#C6A15B',
          light: '#E0C58A',
          dark: '#A6823F',
          muted: '#C6A15B',
        },
        sage: {
          DEFAULT: '#A8B9A8',
          light: '#C5D3C5',
          dark: '#869A86',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Cinzel', 'Georgia', 'serif'],
      },
      boxShadow: {
        'subtle': '0 2px 10px rgba(9, 41, 31, 0.04)',
        'elevated': '0 10px 30px -5px rgba(9, 41, 31, 0.08), 0 4px 12px -2px rgba(9, 41, 31, 0.04)',
        'elevated-hover': '0 20px 40px -10px rgba(9, 41, 31, 0.12), 0 8px 16px -4px rgba(9, 41, 31, 0.06)',
        'gold-glow': '0 0 25px rgba(198, 161, 91, 0.28)',
        'gold-subtle': '0 4px 20px rgba(198, 161, 91, 0.18)',
        'emerald-glow': '0 0 25px rgba(22, 75, 59, 0.25)',
      },
      animation: {
        'ken-burns': 'kenburns 28s ease infinite alternate',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.10)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
