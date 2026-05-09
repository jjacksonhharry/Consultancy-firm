/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* ── Core Brand ── */
        navy:        '#0a0f1e',
        'navy-mid':  '#111827',
        'navy-light':'#1e2d45',
        emerald:     '#16a37a',
        'emerald-dark': '#0d7a5c',
        'emerald-light':'#1db88a',
        gold:        '#c9922a',
        charcoal:    '#1c1f26',

        /* ── Surface ── */
        cream:       '#f8f6f2',
        'warm-white':'#fdfcfa',
        'surface-1': '#f4f2ee',
        'surface-2': '#edeae5',
        'surface-3': '#e5e2dc',

        /* ── Text ── */
        'text-primary':   '#1c1f26',
        'text-secondary': '#4b5563',
        'text-muted':     '#9ca3af',
        'text-inverse':   '#f9fafb',

        /* ── Semantic ── */
        error:  '#dc2626',
        success:'#16a34a',

        /* ── Legacy aliases (keep for backward compat) ── */
        primary:              '#0a0f1e',
        'primary-container':  '#111827',
        'on-primary':         '#ffffff',
        'on-primary-container':'#8fa3c0',
        secondary:            '#16a37a',
        'secondary-dark':     '#0d7a5c',
        'on-secondary':       '#ffffff',
        'secondary-container':'#a7f3d0',
        'on-secondary-container':'#065f46',
        'secondary-fixed':    '#6ee7b7',
        tertiary:             '#170900',
        'tertiary-fixed':     '#fde68a',
        'on-tertiary-container':'#b45309',
        'on-tertiary-fixed-variant':'#92400e',
        surface:              '#fdfcfa',
        'surface-bright':     '#fdfcfa',
        'surface-dim':        '#d1cec9',
        'surface-container':  '#f4f2ee',
        'surface-container-low':  '#f8f6f2',
        'surface-container-high': '#edeae5',
        'surface-container-highest':'#e5e2dc',
        'surface-container-lowest':'#ffffff',
        'on-surface':         '#1c1f26',
        'on-surface-variant': '#6b7280',
        'inverse-surface':    '#2d2d2b',
        'inverse-on-surface': '#f3f0ed',
        outline:              '#9ca3af',
        'outline-variant':    '#d1d5db',
      },
      fontFamily: {
        display:   ['Playfair Display', 'Georgia', 'serif'],
        editorial: ['Playfair Display', 'Georgia', 'serif'],
        heading:   ['DM Sans', 'Inter', 'sans-serif'],
        body:      ['DM Sans', 'Inter', 'sans-serif'],
        sans:      ['DM Sans', 'Inter', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter:  '-0.02em',
        tight:    '-0.01em',
        widest:   '0.12em',
      },
      boxShadow: {
        soft:    '0 2px 12px rgba(0,0,0,0.05)',
        card:    '0 1px 8px rgba(0,0,0,0.06)',
        float:   '0 12px 40px rgba(0,0,0,0.1)',
        'float-emerald': '0 8px 24px rgba(22,163,122,0.25)',
        nav:     '0 1px 0 rgba(0,0,0,0.06)',
        modal:   '0 24px 80px rgba(0,0,0,0.2)',
        inset:   'inset 0 1px 3px rgba(0,0,0,0.06)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'radial-gradient(ellipse 80% 60% at 20% 40%, rgba(22,163,122,0.06) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 60%, rgba(10,15,30,0.04) 0%, transparent 60%)',
      },
    },
  },
  plugins: [],
};
