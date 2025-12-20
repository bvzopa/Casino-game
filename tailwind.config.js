/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Stake.com inspired color palette
        stake: {
          bg: {
            primary: '#0f1923',
            secondary: '#1a2c38',
            elevated: '#213743',
            panel: '#0d1820',
          },
          accent: {
            green: '#00e701',
            'green-dark': '#00c74d',
            purple: '#b366ff',
            pink: '#ff6b9d',
            gold: '#ffd700',
            red: '#ff4757',
            blue: '#00d4ff',
          },
          text: {
            primary: '#ffffff',
            secondary: '#8f9bb3',
            muted: '#5a6478',
          },
          border: {
            subtle: 'rgba(255, 255, 255, 0.1)',
            glass: 'rgba(255, 255, 255, 0.1)',
          },
        },
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(0, 231, 1, 0.5)',
        'glow-purple': '0 0 20px rgba(179, 102, 255, 0.5)',
        'glow-gold': '0 0 20px rgba(255, 215, 0, 0.5)',
        'glow-blue': '0 0 20px rgba(0, 212, 255, 0.5)',
        'neon-green': '0 0 10px rgba(0, 231, 1, 0.3), 0 0 20px rgba(0, 231, 1, 0.2)',
        'neon-purple': '0 0 10px rgba(179, 102, 255, 0.3), 0 0 20px rgba(179, 102, 255, 0.2)',
      },
      backdropBlur: {
        xs: '2px',
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
