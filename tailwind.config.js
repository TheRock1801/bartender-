/** @type {import('tailwindcss').Config} */
// Design tokens: Demi & Ryleigh's "greens and browns, cute Italian" look (2026-12-01).
// Colour names are shared with the classes used across the app: cocoa = chestnut text,
// olive = the green for buttons and anything picked, amber = terracotta-brown accents.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F4EDDC',   // parchment, page background
        ivory: '#F4EDDC',   // cards and sheets: same paper, a fine rule instead of a tint
        sand: '#E6D8BA',    // secondary surfaces
        taupe: '#9C7B5B',   // brown hairlines (used at /30–/60)
        peach: '#C9B27C',   // olive-gold, decorative only
        cocoa: '#3E2B1F',   // dark chestnut, body text
        espresso: '#3E2B1F',
        stone: '#7F6E5E',   // muted text
        olive: '#4B5B2E',   // basil green: primary buttons, selected states
        amber: '#9A5530',   // terracotta brown, sparing accents
        sage: '#76863F',    // olive green, "made" states
        mist: '#E3D9C4',    // cancelled / run out
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '0.375rem',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      transitionDuration: {
        DEFAULT: '180ms',
      },
    },
  },
  plugins: [],
}
