/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF8C42', // Warm Coral Orange - energetic yet calming
          dark: '#E85D2F', // Deep orange for hover states
          light: '#FFB896', // Light peach-orange
        },
        secondary: {
          DEFAULT: '#FFA07A', // Soft Peach - warm and inviting
          dark: '#FF8C69',
          light: '#FFD4C4',
        },
        accent: {
          DEFAULT: '#FFE6C7', // Warm Cream - gentle and soothing
          dark: '#FFD4A3',
          light: '#FFF4E6',
        },
        background: '#FFF8F0', // Soft cream background - warm and clean
        surface: '#FFFFFF',
        text: {
          primary: '#2C1810', // Deep brown-charcoal - warm and readable
          muted: '#8B6F5E', // Muted brown-orange
        },
        border: '#FFE6D5', // Soft peach-tinted border
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 12px rgba(232, 93, 47, 0.08)',
        'soft-lg': '0 8px 24px rgba(232, 93, 47, 0.12)',
        'glow': '0 0 20px rgba(255, 140, 66, 0.3)',
        'glow-lg': '0 0 40px rgba(255, 140, 66, 0.4)',
        'orange-glow': '0 0 20px rgba(255, 140, 66, 0.25)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slideIn': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 140, 66, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(255, 140, 66, 0.6)' },
        },
        pulse: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}

