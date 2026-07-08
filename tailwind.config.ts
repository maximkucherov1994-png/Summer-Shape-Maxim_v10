import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        night: '#071719',
        deep: '#0b2529',
        mint: '#82e4d4',
        gold: '#f0c66a',
        coral: '#ff8ea3'
      },
      boxShadow: {
        glow: '0 0 40px rgba(130, 228, 212, 0.16)'
      }
    }
  },
  plugins: []
}

export default config
