/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Tokens del sistema "Palma" (definidos como CSS vars en globals.css)
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        muted: 'var(--muted)',
        faint: 'var(--faint)',
        line: 'var(--line)',
        'line-soft': 'var(--line-soft)',
        green: 'var(--green)',
        'green-deep': 'var(--green-deep)',
        'green-soft': 'var(--green-soft)',
        'green-line': 'var(--green-line)',
        blue: 'var(--blue)',
        'blue-soft': 'var(--blue-soft)',
        amber: 'var(--amber)',
        'amber-soft': 'var(--amber-soft)',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: '7px',
        md: '12px',
        lg: '18px',
      },
      boxShadow: {
        sm: '0 1px 2px oklch(0.3 0.02 150 / 0.04), 0 1px 1px oklch(0.3 0.02 150 / 0.03)',
        md: '0 4px 16px oklch(0.3 0.02 150 / 0.06), 0 1px 3px oklch(0.3 0.02 150 / 0.04)',
        lg: '0 18px 50px oklch(0.3 0.02 150 / 0.10), 0 4px 12px oklch(0.3 0.02 150 / 0.05)',
      },
      maxWidth: {
        wrap: '1240px',
      },
    },
  },
  plugins: [],
};
