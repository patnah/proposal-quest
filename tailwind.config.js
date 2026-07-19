/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          deep: '#1A1025',
          purple: '#2A1B3D',
        },
        wyrm: {
          deep: '#0A1F15',
          green: '#0F2E1F',
        },
        ember: {
          gold: '#D4A24C',
          red: '#8B2E2E',
        },
        house: {
          stone: '#6B4A2F',
          tide: '#1E5A7A',
          storm: '#4A4E54',
          flame: '#8B2E2E',
        },
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        rune: ['MedievalSharp', 'cursive'],
        body: ['Inter', 'sans-serif'],
        read: ['"Source Serif 4"', 'serif'],
      },
      backgroundImage: {
        'quest-gradient': 'linear-gradient(160deg, #2A1B3D 0%, #1A1025 35%, #0F2E1F 75%, #0A1F15 100%)',
      },
      boxShadow: {
        ember: '0 0 20px rgba(212, 162, 76, 0.55)',
        damage: '0 0 20px rgba(139, 46, 46, 0.55)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        flyup: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(-40px)', opacity: '0' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.75' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        flyup: 'flyup 1s ease-out forwards',
        flicker: 'flicker 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
