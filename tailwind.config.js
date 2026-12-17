/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#172554',
          light: '#1E3A8A',
          dark: '#0F172A',
        },
        accent: {
          DEFAULT: '#E63946',
          hover: '#D62839',
          soft: '#FFF1F2',
        },
        electric: {
          DEFAULT: '#2563EB',
          light: '#60A5FA',
        },
        violetaccent: {
          DEFAULT: '#8B5CF6',
          light: '#A78BFA',
        },
        surface: {
          light: '#F8FAFC',
          dark: '#0F172A',
          card: '#FFFFFF',
        },
        muted: '#64748B',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 6px 28px -6px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.05)',
        'card-hover':
          '0 22px 44px -12px rgba(23, 37, 84, 0.18), 0 8px 20px -6px rgba(37, 99, 235, 0.12)',
        glow: '0 0 44px -8px rgba(37, 99, 235, 0.4), 0 0 28px -6px rgba(230, 57, 70, 0.35)',
        glass: '0 10px 35px -10px rgba(23, 37, 84, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1.5deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(8px) rotate(-2deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.95' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        gradientPan: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6.5s ease-in-out infinite',
        'float-reverse': 'floatReverse 7.5s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 4.5s ease-in-out infinite',
        'spin-slow': 'spinSlow 26s linear infinite',
        'gradient-pan': 'gradientPan 8s ease infinite',
      },
    },
  },
  plugins: [],
};
