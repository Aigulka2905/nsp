import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* ── backgrounds ── */
        'page':    '#FAF7F2',
        'surface': '#FFFFFF',
        'card':    '#FFFFFF',
        'raised':  '#F5EDE3',
        /* ── borders ── */
        'border':        '#E8D5C0',
        'border-strong': '#D4BAA0',
        /* ── primary: brown ── */
        'brown':      '#7C4B2A',
        'brown-dark': '#5A3320',
        'brown-bg':   '#F5EDE3',
        /* ── accent: gold ── */
        'gold':      '#C9A84C',
        'gold-dark': '#A88930',
        'gold-bg':   '#FBF5E0',
        /* ── text ── */
        't1': '#2C1810',
        't2': '#5C3D2E',
        't3': '#8B6B5A',
        't4': '#B89080',
        /* ── status ── */
        'jade':    '#1DAF75',
        'jade-bg': '#E8FBF3',
        'crimson': '#E63946',
      },
      fontFamily: {
        display: ['var(--font-bebas)'],
        sora:    ['var(--font-sora)', 'sans-serif'],
        sans:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      animation: {
        marquee:   'marquee 35s linear infinite',
        'pulse-slow':'pulse 3s ease-in-out infinite',
        float:     'float 5s ease-in-out infinite',
        shimmer:   'shimmer 2.5s linear infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
      },
      keyframes: {
        marquee:  { '0%':{ transform:'translateX(0)' }, '100%':{ transform:'translateX(-50%)' } },
        float:    { '0%,100%':{ transform:'translateY(0)' }, '50%':{ transform:'translateY(-12px)' } },
        shimmer:  { '0%':{ backgroundPosition:'-200% 0' }, '100%':{ backgroundPosition:'200% 0' } },
        'fade-up':{ '0%':{ opacity:'0', transform:'translateY(22px)', filter:'blur(4px)' }, '100%':{ opacity:'1', transform:'translateY(0)', filter:'blur(0)' } },
        'fade-in':{ '0%':{ opacity:'0' }, '100%':{ opacity:'1' } },
      },
      boxShadow: {
        'card':       '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.08), 0 16px 40px rgba(124,75,42,0.10)',
        'button':     '0 2px 8px rgba(124,75,42,0.32)',
        'gold-glow':  '0 4px 20px rgba(201,168,76,0.30)',
      },
    },
  },
  plugins: [],
}

export default config
