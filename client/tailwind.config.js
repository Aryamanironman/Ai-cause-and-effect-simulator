/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          blue: '#00f0ff',
          purple: '#bf00ff',
          pink: '#ff00aa',
          green: '#00ff9f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'flicker': 'flicker 2s linear infinite',
        'scan': 'scan 4s linear infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
        scan: {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '0% 100%' },
        },
      },
      boxShadow: {
        neon: '0 0 10px #00f0ff, 0 0 40px #00f0ff22',
        'neon-purple': '0 0 10px #bf00ff, 0 0 40px #bf00ff22',
        'neon-pink': '0 0 10px #ff00aa, 0 0 40px #ff00aa22',
      },
    },
  },
  plugins: [],
}
