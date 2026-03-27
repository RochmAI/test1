import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      /* ── Colors (Spec §2.1) ─────────────────────────────── */
      colors: {
        deep: '#070D1A',
        navy: '#0A1628',
        surface: '#0F1A2E',
        'surface-alt': '#142035',
        sapphire: {
          DEFAULT: '#1A56DB',
          light: '#3B7AEE',
        },
        cyan: '#06C8DC',
        'text-primary': '#E8EDF5',
        'text-secondary': '#8A9BBE',
        border: {
          DEFAULT: '#1E3A5F',
        },
        success: '#22C55E',
        warning: '#F59E0B',
        error: '#EF4444',
        overlay: 'rgba(7,13,26,0.8)',
      },

      /* ── Gradients (Spec §2.2) ──────────────────────────── */
      backgroundImage: {
        'gradient-primary':
          'linear-gradient(135deg, #1A56DB 0%, #06C8DC 100%)',
        'gradient-horizontal':
          'linear-gradient(90deg, #1A56DB 0%, #06C8DC 100%)',
        'gradient-dark':
          'linear-gradient(180deg, #070D1A 0%, #0A1628 100%)',
        'gradient-surface':
          'linear-gradient(180deg, #0F1A2E 0%, #0A1628 100%)',
        'gradient-text':
          'linear-gradient(135deg, #1A56DB, #06C8DC)',
        'glow-sapphire':
          'radial-gradient(ellipse at 65% 15%, rgba(26,86,219,0.28) 0%, transparent 65%)',
        'glow-cyan':
          'radial-gradient(ellipse at 35% 80%, rgba(6,200,220,0.15) 0%, transparent 55%)',
      },

      /* ── Typography (Spec §2.3) ─────────────────────────── */
      fontFamily: {
        sora: ['var(--font-sora)', 'sans-serif'],
        raleway: ['var(--font-raleway)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },

      fontSize: {
        /** Display Hero — Sora 800, 1.0 line-height */
        'display-hero': [
          'clamp(40px, 10vw, 120px)',
          { lineHeight: '1', fontWeight: '800' },
        ],
        /** Display — Sora 700, 1.05 line-height */
        display: [
          'clamp(32px, 6vw, 80px)',
          { lineHeight: '1.05', fontWeight: '700' },
        ],
        /** H1 — Sora 700, 1.1 line-height */
        h1: [
          'clamp(26px, 4vw, 56px)',
          { lineHeight: '1.1', fontWeight: '700' },
        ],
        /** H2 — Sora 600, 1.2 line-height */
        h2: ['32px', { lineHeight: '1.2', fontWeight: '600' }],
        /** H3 — Sora 600, 1.3 line-height */
        h3: ['24px', { lineHeight: '1.3', fontWeight: '600' }],
        /** H4 — Sora 600, 1.3 line-height */
        h4: ['20px', { lineHeight: '1.3', fontWeight: '600' }],
        /** Body Large — Raleway 400, 1.7 line-height */
        'body-lg': ['18px', { lineHeight: '1.7', fontWeight: '400' }],
        /** Body — Raleway 400, 1.65 line-height */
        body: ['16px', { lineHeight: '1.65', fontWeight: '400' }],
        /** Body Strong — Raleway 600, 1.65 line-height */
        'body-strong': ['16px', { lineHeight: '1.65', fontWeight: '600' }],
        /** Caption — Sora 400, 1.5 line-height */
        caption: ['13px', { lineHeight: '1.5', fontWeight: '400' }],
        /** Eyebrow — Sora 700, 1.4 line-height, uppercase + 0.15em tracking */
        eyebrow: ['11px', { lineHeight: '1.4', fontWeight: '700', letterSpacing: '0.15em' }],
        /** Button Large — Sora 700, 1.0 line-height */
        'btn-lg': ['16px', { lineHeight: '1', fontWeight: '700' }],
        /** Button — Sora 600, 1.0 line-height */
        btn: ['14px', { lineHeight: '1', fontWeight: '600' }],
        /** Code — JetBrains Mono 400, 1.6 line-height */
        code: ['14px', { lineHeight: '1.6', fontWeight: '400' }],
        /** Code Inline — JetBrains Mono 400 */
        'code-inline': ['13px', { lineHeight: 'inherit', fontWeight: '400' }],
      },

      /* ── Spacing & Layout (Spec §2.4) ───────────────────── */
      spacing: {
        'section-y': '120px',
        'section-y-tablet': '96px',
        'section-y-mobile': '80px',
        'container-x': '80px',
        'container-x-tablet': '48px',
        'container-x-mobile': '24px',
      },

      maxWidth: {
        container: '1440px',
      },

      /* ── Shadows (Spec §2.5) ────────────────────────────── */
      boxShadow: {
        subtle: '0 1px 3px rgba(0,0,0,0.3)',
        card: '0 4px 16px rgba(0,0,0,0.4), 0 0 0 1px rgba(26,86,219,0.1)',
        floating:
          '0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(26,86,219,0.15)',
        glow: '0 0 40px rgba(26,86,219,0.3), 0 8px 32px rgba(0,0,0,0.6)',
        inset: 'inset 0 1px 0 rgba(255,255,255,0.05)',
      },

      /* ── Border Radius (Spec §2.6) ─────────────────────── */
      borderRadius: {
        sm: '4px',
        md: '6px',
        lg: '12px',
        xl: '16px',
        full: '9999px',
      },

      /* ── Animation (Spec §2.7) ──────────────────────────── */
      keyframes: {
        grain: {
          '0%': { transform: 'translate(0, 0)' },
          '25%': { transform: 'translate(-5%, -5%)' },
          '50%': { transform: 'translate(5%, 0)' },
          '75%': { transform: 'translate(0, 5%)' },
          '100%': { transform: 'translate(-5%, -5%)' },
        },
        'scroll-indicator': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
        'float-404': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        grain: 'grain 4s steps(4) infinite',
        'scroll-indicator': 'scroll-indicator 1.5s ease-in-out infinite',
        'float-404': 'float-404 3s ease-in-out infinite',
      },

      /* ── Transitions ────────────────────────────────────── */
      transitionDuration: {
        DEFAULT: '250ms',
      },
    },
  },
  plugins: [],
};

export default config;
