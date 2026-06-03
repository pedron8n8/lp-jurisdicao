import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

/**
 * Paleta consolidada a partir da identidade do produto Jurisdição:
 * - `ink` / `navy`: azul-marinho profundo (deriva do token --primary do app:
 *    HSL 222.2 47.4% 11.2%). Transmite credibilidade jurídica e sofisticação.
 * - `accent` (emerald): cor de destaque/CTA e de "confiança/LGPD" já usada no app.
 * - neutros: escala slate padrão do Tailwind (textos e fundos claros).
 */
const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: { '2xl': '1200px' },
    },
    // Cantos retos em toda a interface — visual minimalista e sóbrio.
    borderRadius: {
      none: '0',
      sm: '0',
      DEFAULT: '0',
      md: '0',
      lg: '0',
      xl: '0',
      '2xl': '0',
      '3xl': '0',
      full: '0',
    },
    extend: {
      colors: {
        // Azul-marinho da marca (seções escuras, textos fortes, botão primário).
        ink: '#0A1020',
        navy: {
          950: '#0A1020',
          900: '#0F172A',
          800: '#16223D',
          700: '#1E2A47',
          600: '#27365C',
        },
        // Verde-esmeralda — destaque, métricas e CTAs.
        accent: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        content: '1120px',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [animate],
};

export default config;
