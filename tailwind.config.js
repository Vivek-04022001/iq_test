/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Near-black canvas
        ink: {
          950: '#08080c',
          900: '#0b0b12',
          850: '#10101a',
          800: '#15151f',
        },
        // Indigo -> violet accent family
        accent: {
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#7c3aed',
          700: '#6d28d9',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(124,58,237,0.18), 0 12px 40px -12px rgba(99,102,241,0.45)',
        'glow-soft': '0 10px 50px -20px rgba(99,102,241,0.5)',
      },
      keyframes: {
        aurora: {
          from: { backgroundPosition: '50% 50%, 50% 50%' },
          to: { backgroundPosition: '350% 50%, 350% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        spotlight: {
          '0%': { opacity: 0, transform: 'translate(-72%, -62%) scale(0.5)' },
          '100%': { opacity: 1, transform: 'translate(-50%,-40%) scale(1)' },
        },
      },
      animation: {
        aurora: 'aurora 60s linear infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        spotlight: 'spotlight 2s ease 0.5s 1 forwards',
      },
    },
  },
  plugins: [],
}
