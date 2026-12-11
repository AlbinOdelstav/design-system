/**
 * SINGLE SOURCE OF TRUTH for design tokens.
 *
 * This file is plain `.mjs` on purpose so it can be imported by BOTH:
 *   - the Node token generator (scripts/build-tokens.mjs, no TS loader), and
 *   - the TypeScript code (tokens.ts / css-var-name.ts / tailwind/preset.ts)
 * Types live alongside in `tokens.data.d.mts`.
 *
 * Every token maps to a CSS custom property (see `cssVarName`) emitted into
 * `:root {}` by the generator AND by the Tailwind preset's base layer, and to a
 * `var(--...)` reference in the preset. Editing a value here is the only place
 * a token changes.
 *
 * Theming: `colors` / `shadow` / `gradient` are the light theme (`:root`).
 * `colorsDark` / `shadowDark` / `gradientDark` override them under
 * `[data-theme="dark"]` (any element, so a single dark section works too) and
 * under `[data-theme="system"]` when the OS prefers dark. Dark is opt-in.
 *
 * Contrast (WCAG AA): every `*-fg` on its solid, every `*-subtle-fg` on its
 * `*-subtle`, and text / text-muted / text-subtle on bg-base, bg-subtle and
 * surface are >= 4.5:1 in both themes.
 */

export const colors = {
  'bg-base': '#F6F7F9',
  'bg-subtle': '#EEF0F4',
  surface: '#FFFFFF',
  'surface-raised': '#FFFFFF',
  'surface-sunken': '#F1F3F6',
  overlay: 'rgba(9,12,22,0.52)',

  'border-subtle': '#E7E9EE',
  border: '#D9DCE3',
  'border-strong': '#B7BDC9',

  text: '#0E1320',
  'text-muted': '#475166',
  'text-subtle': '#616B80',
  'text-inverse': '#FFFFFF',
  'text-placeholder': '#8A93A6',

  primary: '#2F4BE0',
  'primary-hover': '#2539C4',
  'primary-active': '#1C2C9E',
  'primary-fg': '#FFFFFF',
  'primary-subtle': '#E5E9FE',
  'primary-subtle-fg': '#1C2C9E',

  secondary: '#475166',
  'secondary-hover': '#343C4E',
  'secondary-fg': '#1E2433',
  'secondary-subtle': '#EBEDF2',
  'secondary-subtle-fg': '#1E2433',

  // Energetic "streak / flame" accent. `accent` carries white text (AA);
  // `accent-bright` is decorative only (glows, flame icons, gradients).
  accent: '#D2440C',
  'accent-hover': '#B83A09',
  'accent-fg': '#FFFFFF',
  'accent-bright': '#FF6A2B',
  'accent-subtle': '#FFEDE3',
  'accent-subtle-fg': '#9A3412',

  success: '#047857',
  'success-hover': '#065F46',
  'success-fg': '#FFFFFF',
  'success-subtle': '#D1FAE5',
  'success-subtle-fg': '#065F46',

  warning: '#B45309',
  'warning-hover': '#92400E',
  'warning-fg': '#FFFFFF',
  'warning-subtle': '#FEF3C7',
  'warning-subtle-fg': '#78350F',

  danger: '#DC2626',
  'danger-hover': '#B91C1C',
  'danger-fg': '#FFFFFF',
  'danger-subtle': '#FEE2E2',
  'danger-subtle-fg': '#991B1B',

  info: '#2F4BE0',
  'info-subtle': '#E5E9FE',
  'info-subtle-fg': '#1C2C9E',
};

/** Dark-theme overrides (same keys as `colors`). */
export const colorsDark = {
  'bg-base': '#0A0C12',
  'bg-subtle': '#12151D',
  surface: '#141821',
  'surface-raised': '#1A1F2A',
  'surface-sunken': '#0E1118',
  overlay: 'rgba(0,0,0,0.64)',

  'border-subtle': '#1F2430',
  border: '#2A303D',
  'border-strong': '#3C4454',

  text: '#F2F4F8',
  'text-muted': '#A6AEBD',
  'text-subtle': '#8B94A5',
  'text-inverse': '#0E1320',
  'text-placeholder': '#6B7385',

  primary: '#4A63F0',
  'primary-hover': '#5B73F5',
  'primary-active': '#3A52DB',
  'primary-fg': '#FFFFFF',
  'primary-subtle': '#1C2449',
  'primary-subtle-fg': '#B9C5FF',

  secondary: '#A6AEBD',
  'secondary-hover': '#C3C9D4',
  'secondary-fg': '#E2E6EE',
  'secondary-subtle': '#222835',
  'secondary-subtle-fg': '#E2E6EE',

  accent: '#FF7A3D',
  'accent-hover': '#FF8F5C',
  'accent-fg': '#0E1320',
  'accent-bright': '#FF7A3D',
  'accent-subtle': '#331C0E',
  'accent-subtle-fg': '#FDBA74',

  success: '#34D399',
  'success-hover': '#6EE7B7',
  'success-fg': '#0E1320',
  'success-subtle': '#0F2A22',
  'success-subtle-fg': '#6EE7B7',

  warning: '#FBBF24',
  'warning-hover': '#FCD34D',
  'warning-fg': '#0E1320',
  'warning-subtle': '#2E230D',
  'warning-subtle-fg': '#FCD34D',

  danger: '#F87171',
  'danger-hover': '#FCA5A5',
  'danger-fg': '#0E1320',
  'danger-subtle': '#331516',
  'danger-subtle-fg': '#FCA5A5',

  info: '#4A63F0',
  'info-subtle': '#1C2449',
  'info-subtle-fg': '#B9C5FF',
};

export const radius = {
  none: '0px',
  sm: '6px',
  md: '10px',
  lg: '14px',
  xl: '20px',
  '2xl': '28px',
  full: '9999px',
};

// Layered, cool-tinted shadows: a tight contact shadow + a soft ambient one.
export const shadow = {
  xs: '0 1px 2px rgba(16,24,40,0.05)',
  sm: '0 1px 2px rgba(16,24,40,0.04), 0 1px 3px rgba(16,24,40,0.06)',
  md: '0 1px 2px rgba(16,24,40,0.04), 0 4px 8px -2px rgba(16,24,40,0.06), 0 12px 24px -6px rgba(16,24,40,0.08)',
  lg: '0 2px 4px rgba(16,24,40,0.04), 0 12px 24px -4px rgba(16,24,40,0.08), 0 24px 48px -12px rgba(16,24,40,0.12)',
  xl: '0 4px 8px rgba(16,24,40,0.04), 0 24px 48px -8px rgba(16,24,40,0.14), 0 48px 96px -24px rgba(16,24,40,0.18)',
  // Two-ring focus indicator (surface gap + solid ring) for >= 3:1 non-text contrast.
  focus: '0 0 0 2px var(--color-surface), 0 0 0 4px var(--color-primary)',
  'focus-danger': '0 0 0 2px var(--color-surface), 0 0 0 4px var(--color-danger)',
  // Solid-button depth: contact shadow + top inner highlight.
  button: '0 1px 2px rgba(16,24,40,0.12), inset 0 1px 0 rgba(255,255,255,0.16)',
  inset: 'inset 0 1px 2px rgba(16,24,40,0.06)',
  'glow-primary': '0 8px 24px -6px rgba(47,75,224,0.45)',
  'glow-accent': '0 8px 24px -6px rgba(255,90,31,0.45)',
  'glow-success': '0 8px 24px -6px rgba(4,120,87,0.40)',
};

export const shadowDark = {
  xs: '0 1px 2px rgba(0,0,0,0.30)',
  sm: '0 1px 2px rgba(0,0,0,0.30), 0 1px 3px rgba(0,0,0,0.25)',
  md: '0 1px 2px rgba(0,0,0,0.30), 0 8px 16px -4px rgba(0,0,0,0.40)',
  lg: '0 2px 4px rgba(0,0,0,0.30), 0 16px 32px -8px rgba(0,0,0,0.50)',
  xl: '0 4px 8px rgba(0,0,0,0.30), 0 32px 64px -16px rgba(0,0,0,0.60)',
  focus: '0 0 0 2px var(--color-surface), 0 0 0 4px var(--color-primary)',
  'focus-danger': '0 0 0 2px var(--color-surface), 0 0 0 4px var(--color-danger)',
  button: '0 1px 2px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.12)',
  inset: 'inset 0 1px 2px rgba(0,0,0,0.40)',
  'glow-primary': '0 8px 28px -6px rgba(74,99,240,0.55)',
  'glow-accent': '0 8px 28px -6px rgba(255,122,61,0.50)',
  'glow-success': '0 8px 28px -6px rgba(52,211,153,0.40)',
};

/** Gradient tokens -> `bg-gradient-<key>` utilities. */
export const gradient = {
  // Hero / CTA surfaces. White text stays >= 4.5:1 across every stop.
  primary: 'linear-gradient(135deg, #3D5AFE 0%, #2F4BE0 50%, #2335B8 100%)',
  // Streak / flame. Decorative: put no body text on it.
  accent: 'linear-gradient(135deg, #FFB020 0%, #FF6A2B 50%, #E5372A 100%)',
  success: 'linear-gradient(135deg, #34D399 0%, #059669 100%)',
  // Barely-there sheen for raised cards.
  surface: 'linear-gradient(180deg, #FFFFFF 0%, #F9FAFB 100%)',
  // Soft brand glow for the top of a page / hero.
  glow: 'radial-gradient(120% 80% at 50% 0%, rgba(47,75,224,0.12) 0%, rgba(47,75,224,0) 60%)',
};

export const gradientDark = {
  primary: 'linear-gradient(135deg, #5B73F5 0%, #4A63F0 50%, #3443C9 100%)',
  accent: 'linear-gradient(135deg, #FFB020 0%, #FF6A2B 50%, #E5372A 100%)',
  success: 'linear-gradient(135deg, #34D399 0%, #059669 100%)',
  surface: 'linear-gradient(180deg, #1A1F2A 0%, #141821 100%)',
  glow: 'radial-gradient(120% 80% at 50% 0%, rgba(74,99,240,0.22) 0%, rgba(74,99,240,0) 60%)',
};

export const fontFamily = {
  // "Inter Variable" comes from @fontsource-variable/inter (see README); the
  // static "Inter" name covers a self-hosted / Google Fonts <link> setup.
  sans: '"Inter Variable", "Inter", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  display: '"Inter Variable", "Inter Display", "Inter", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
};

// [size, lineHeight]
export const fontSize = {
  'display-xl': ['4.5rem', '1.00'],
  display: ['3.25rem', '1.05'],
  h1: ['2rem', '1.15'],
  h2: ['1.5rem', '1.25'],
  h3: ['1.25rem', '1.30'],
  h4: ['1.125rem', '1.35'],
  'body-lg': ['1.125rem', '1.60'],
  body: ['1rem', '1.55'],
  'body-sm': ['0.875rem', '1.50'],
  label: ['0.875rem', '1.40'],
  'label-sm': ['0.75rem', '1.40'],
  caption: ['0.75rem', '1.50'],
  overline: ['0.6875rem', '1.40'],
};

export const fontWeight = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
};

export const letterSpacing = {
  tighter: '-0.035em',
  tight: '-0.02em',
  snug: '-0.01em',
  normal: '0',
  wide: '0.08em',
};

export const duration = {
  instant: '0ms',
  fast: '120ms',
  normal: '200ms',
  slow: '300ms',
  slower: '500ms',
  slowest: '900ms',
};

export const easing = {
  ease: 'cubic-bezier(0.4,0,0.2,1)',
  out: 'cubic-bezier(0,0,0.2,1)',
  in: 'cubic-bezier(0.4,0,1,1)',
  spring: 'cubic-bezier(0.34,1.56,0.64,1)',
  emphasized: 'cubic-bezier(0.2,0,0,1)',
};

export const borderWidth = {
  '1': '1px',
  '2': '2px',
};

const PREFIX = {
  color: 'color',
  radius: 'radius',
  shadow: 'shadow',
  gradient: 'gradient',
  fontFamily: 'font',
  fontSize: 'text',
  lineHeight: 'leading',
  fontWeight: 'weight',
  letterSpacing: 'tracking',
  duration: 'duration',
  easing: 'ease',
  borderWidth: 'border',
};

/**
 * Maps a token (category, key) to its CSS custom property name.
 * Shared by the generator and the Tailwind preset so naming never drifts.
 */
export function cssVarName(category, key) {
  const prefix = PREFIX[category];
  if (!prefix) throw new Error(`Unknown token category: ${category}`);
  return `--${prefix}-${key}`;
}

function collect(out, category, map) {
  for (const [key, value] of Object.entries(map)) out[cssVarName(category, key)] = value;
}

/**
 * Every CSS custom property for a theme, as `{ '--name': value }`.
 * `light` is the full set (for `:root`); `dark` is only the overrides.
 * Used by the generator (styles.css) and the preset (Tailwind base layer).
 */
export function themeVars(theme = 'light') {
  const out = {};
  if (theme === 'dark') {
    collect(out, 'color', colorsDark);
    collect(out, 'shadow', shadowDark);
    collect(out, 'gradient', gradientDark);
    return out;
  }
  collect(out, 'color', colors);
  collect(out, 'radius', radius);
  collect(out, 'shadow', shadow);
  collect(out, 'gradient', gradient);
  collect(out, 'fontFamily', fontFamily);
  for (const [key, [size, lineHeight]] of Object.entries(fontSize)) {
    out[cssVarName('fontSize', key)] = size;
    out[cssVarName('lineHeight', key)] = lineHeight;
  }
  collect(out, 'fontWeight', fontWeight);
  collect(out, 'letterSpacing', letterSpacing);
  collect(out, 'duration', duration);
  collect(out, 'easing', easing);
  collect(out, 'borderWidth', borderWidth);
  return out;
}

export const tokens = {
  colors,
  colorsDark,
  radius,
  shadow,
  shadowDark,
  gradient,
  gradientDark,
  fontFamily,
  fontSize,
  fontWeight,
  letterSpacing,
  duration,
  easing,
  borderWidth,
};
