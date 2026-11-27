/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        limewash: '#E6E5D6',
        paper: '#F3F2E8',
        sage: { DEFAULT: '#B5BC9A', light: '#D5D9C1' },
        olive: '#3D4631',
        moss: '#5E6B45',
        umber: { DEFAULT: '#8A4F2B', dark: '#6E3E21' },
        bark: '#1F2119',
        straw: '#D2B66E',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 80%, 100%': { opacity: '0.25' },
          '40%': { opacity: '1' },
        },
      },
      animation: {
        rise: 'rise 0.7s ease-out both',
        'rise-slow': 'rise 1.1s ease-out 0.15s both',
      },
    },
  },
  plugins: [],
};
