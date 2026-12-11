import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';
import animate from 'tailwindcss-animate';
import {
  colors,
  radius,
  shadow,
  gradient,
  fontFamily,
  fontSize,
  fontWeight,
  letterSpacing,
  duration,
  easing,
  borderWidth,
  themeVars,
} from '../tokens/tokens.data.mjs';
import { cssVar } from '../tokens/css-var-name';
import type { TokenCategory } from '../tokens/css-var-name';

/** Build a Tailwind theme map of `key -> var(--token)` references. */
function vars(category: TokenCategory, map: Record<string, unknown>) {
  return Object.fromEntries(Object.keys(map).map((key) => [key, cssVar(category, key)]));
}

function fontSizeVars(): Record<string, [string, { lineHeight: string }]> {
  return Object.fromEntries(
    Object.keys(fontSize).map((key) => [
      key,
      [cssVar('fontSize', key), { lineHeight: cssVar('lineHeight', key) }],
    ]),
  );
}

function gradientVars() {
  return Object.fromEntries(
    Object.keys(gradient).map((key) => [`gradient-${key}`, cssVar('gradient', key)]),
  );
}

/** Inter character variants used for UI text (straight-sided l, open a, etc.). */
const UI_FEATURES = '"cv02", "cv03", "cv04", "cv11"';

/**
 * Emits the token variables (light on :root, dark overrides under
 * [data-theme]) into Tailwind's base layer, plus typographic defaults. This
 * keeps apps that only use the preset in sync with the token source — no
 * hand-copied :root block needed.
 */
const tokenBase = plugin(({ addBase, addUtilities }) => {
  const dark = { colorScheme: 'dark', ...themeVars('dark') };
  addBase({
    ':root': { colorScheme: 'light', ...themeVars('light') },
    '[data-theme="dark"]': dark,
    '@media (prefers-color-scheme: dark)': {
      '[data-theme="system"]': dark,
    },
    body: {
      fontFamily: 'var(--font-sans)',
      fontFeatureSettings: UI_FEATURES,
      fontOpticalSizing: 'auto',
      textRendering: 'optimizeLegibility',
    },
  });
  addUtilities({
    // Big numbers: tabular, open digits, tight tracking.
    '.numeric': {
      fontVariantNumeric: 'tabular-nums',
      fontFeatureSettings: `${UI_FEATURES}, "tnum", "ss01"`,
      letterSpacing: 'var(--tracking-tight)',
    },
    // Glassy translucent surface for sticky bars (falls back to solid surface).
    '.surface-glass': {
      backgroundColor: 'var(--color-surface)',
      '@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))': {
        backgroundColor: 'color-mix(in srgb, var(--color-surface) 78%, transparent)',
        backdropFilter: 'saturate(180%) blur(16px)',
        WebkitBackdropFilter: 'saturate(180%) blur(16px)',
      },
    },
  });
});

/**
 * Tailwind preset generated from the design tokens. Consumers register it via
 * `presets: [uiPreset]`. All values reference CSS variables, which the preset
 * itself defines in the base layer, so theming flows through the token source.
 */
export const uiPreset: Partial<Config> = {
  theme: {
    extend: {
      colors: vars('color', colors),
      borderRadius: vars('radius', radius),
      boxShadow: vars('shadow', shadow),
      backgroundImage: gradientVars(),
      fontFamily: vars('fontFamily', fontFamily),
      fontSize: fontSizeVars(),
      fontWeight: vars('fontWeight', fontWeight),
      letterSpacing: vars('letterSpacing', letterSpacing),
      transitionDuration: vars('duration', duration),
      transitionTimingFunction: vars('easing', easing),
      borderWidth: vars('borderWidth', borderWidth),
      keyframes: {
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '60%': { opacity: '1', transform: 'scale(1.04)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          from: { backgroundPosition: '200% 0' },
          to: { backgroundPosition: '-200% 0' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 color-mix(in srgb, var(--color-primary) 40%, transparent)' },
          '50%': { boxShadow: '0 0 0 6px color-mix(in srgb, var(--color-primary) 0%, transparent)' },
        },
        'grow-y': {
          from: { transform: 'scaleY(0)' },
          to: { transform: 'scaleY(1)' },
        },
        'reveal-x': {
          from: { clipPath: 'inset(-20% 100% -20% -2%)' },
          to: { clipPath: 'inset(-20% -2% -20% -2%)' },
        },
        'confetti-fall': {
          '0%': { opacity: '1', transform: 'translate3d(0,0,0) rotate(0deg)' },
          '100%': {
            opacity: '0',
            transform: 'translate3d(var(--confetti-x, 0px), var(--confetti-y, 320px), 0) rotate(var(--confetti-r, 540deg))',
          },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up var(--duration-slow) var(--ease-out) both',
        pop: 'pop var(--duration-slower) var(--ease-spring) both',
        shimmer: 'shimmer 1.6s linear infinite',
        'glow-pulse': 'glow-pulse 2s var(--ease-ease) infinite',
        'grow-y': 'grow-y var(--duration-slower) var(--ease-emphasized) both',
        'reveal-x': 'reveal-x var(--duration-slowest) var(--ease-emphasized) both',
        confetti: 'confetti-fall 1800ms cubic-bezier(0.2,0.6,0.4,1) both',
      },
    },
  },
  plugins: [animate, tokenBase],
};

export default uiPreset;
