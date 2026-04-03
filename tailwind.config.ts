import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brew: {
          espresso: '#1F120B',
          coffee: '#3B2416',
          cinnamon: '#8C4F24',
          caramel: '#C98A3D',
          saffron: '#D98C2B',
          cream: '#F6E7D8',
          beige: '#EBD3B1',
          white: '#FFF8F1',
          red: '#A93F2D',
          pistachio: '#8FAF6A',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Playfair Display', 'Georgia', 'serif'],
        body: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        ui: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'steam': 'steam 3s ease-in-out infinite',
        'marquee': 'marquee 25s linear infinite',
        'marquee-reverse': 'marquee-reverse 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        steam: {
          '0%': { transform: 'translateY(0) scaleX(1)', opacity: '0.6' },
          '50%': { transform: 'translateY(-20px) scaleX(1.3)', opacity: '0.3' },
          '100%': { transform: 'translateY(-40px) scaleX(0.8)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
      backgroundImage: {
        'brew-gradient': 'linear-gradient(135deg, #1F120B 0%, #3B2416 50%, #8C4F24 100%)',
        'cream-gradient': 'linear-gradient(135deg, #FFF8F1 0%, #F6E7D8 50%, #EBD3B1 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C98A3D 0%, #D98C2B 100%)',
        'warm-radial': 'radial-gradient(ellipse at center, #3B2416 0%, #1F120B 70%)',
      },
      boxShadow: {
        'glow-gold': '0 0 40px rgba(201, 138, 61, 0.4)',
        'glow-coffee': '0 0 40px rgba(59, 36, 22, 0.6)',
        'glow-cream': '0 0 30px rgba(246, 231, 216, 0.3)',
        'luxury': '0 20px 60px rgba(31, 18, 11, 0.4)',
        'card': '0 8px 32px rgba(31, 18, 11, 0.15)',
        'card-hover': '0 20px 60px rgba(31, 18, 11, 0.25)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
