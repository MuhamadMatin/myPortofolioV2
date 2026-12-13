import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

export default <Partial<Config>>{
  darkMode: 'class',
  content: [
    './app/**/*.{vue,js,ts}',
    './components/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Instrument Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"JetBrains Mono"', 'monospace']
      },
      colors: {
        theme: {
          bg: 'rgb(var(--theme-bg) / <alpha-value>)',
          surface: 'rgb(var(--theme-surface) / <alpha-value>)',
          elevated: 'rgb(var(--theme-elevated) / <alpha-value>)',
          hover: 'rgb(var(--theme-hover) / <alpha-value>)',
          border: 'rgb(var(--theme-border) / <alpha-value>)',
          'border-strong': 'rgb(var(--theme-border-strong) / <alpha-value>)',
          'border-hover': 'rgb(var(--theme-border-hover) / <alpha-value>)',
          text: 'rgb(var(--theme-text) / <alpha-value>)',
          secondary: 'rgb(var(--theme-secondary) / <alpha-value>)',
          muted: 'rgb(var(--theme-muted) / <alpha-value>)',
          accent: 'rgb(var(--theme-accent) / <alpha-value>)',
          'accent-nav': 'rgb(var(--theme-accent-nav) / <alpha-value>)',
          'cta-bg': 'rgb(var(--theme-cta-bg) / <alpha-value>)',
          'cta-text': 'rgb(var(--theme-cta-text) / <alpha-value>)',
          'cta-hover-text': 'rgb(var(--theme-cta-hover-text) / <alpha-value>)'
        }
      }
    }
  },
  plugins: [
    plugin(({ addVariant }) => {
      addVariant('oled', 'html.oled &')
    })
  ]
}
