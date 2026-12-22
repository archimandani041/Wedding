/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#F5EFE6',
        'parchment-deep': '#E8DCC8',
        'parchment-warm': '#EFE5D3',
        maroon: '#5C1D1B',
        'maroon-dark': '#3F1211',
        'maroon-soft': '#7A2C29',
        gold: '#B89246',
        'gold-light': '#D9B972',
        'gold-pale': '#EAD6A6',
        charcoal: '#2C221E',
        'charcoal-muted': '#57463E',
      },
      fontFamily: {
        script: ['"Great Vibes"', '"Pinyon Script"', 'cursive'],
        pinyon: ['"Pinyon Script"', '"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        parchment: '0 24px 60px -20px rgba(60, 28, 22, 0.22), 0 8px 20px -8px rgba(92, 29, 27, 0.12)',
        gold: '0 0 36px rgba(217, 185, 114, 0.45)',
        button: '0 10px 24px -10px rgba(92, 29, 27, 0.4)',
      },
      keyframes: {
        bellSway: {
          '0%, 100%': { transform: 'rotate(-2.4deg)' },
          '50%': { transform: 'rotate(2.4deg)' },
        },
        bellSwaySlow: {
          '0%, 100%': { transform: 'rotate(1.8deg)' },
          '50%': { transform: 'rotate(-1.8deg)' },
        },
        diyaGlow: {
          '0%, 100%': { opacity: '0.78', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        shimmerGold: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'bell-sway': 'bellSway 5.5s ease-in-out infinite',
        'bell-sway-slow': 'bellSwaySlow 6.8s ease-in-out infinite',
        'diya-glow': 'diyaGlow 3.2s ease-in-out infinite',
        'shimmer-gold': 'shimmerGold 7s ease infinite',
        'float-gentle': 'floatGentle 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
