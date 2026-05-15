import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'void': '#080808',
        'carbon': '#111111',
        'graphite': '#1a1a1a',
        'smoke': '#2d2d2d',
        'wire': '#3d3d3d',
        'mist': '#888888',
        'silk': '#cccccc',
        'snow': '#f0f0f0',
        'lime': '#c8f560',
        'lime-dim': '#a0c840',
        'amber': '#f5c842',
        'coral': '#ff6b6b',
      },
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'sans-serif'],
        mono: ['var(--font-syne-mono)', 'monospace'],
      },
      letterSpacing: {
        'ultra': '0.3em',
        'mega': '0.5em',
      },
    },
  },
  plugins: [],
}
export default config
