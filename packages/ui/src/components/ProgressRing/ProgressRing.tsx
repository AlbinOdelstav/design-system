import { useEffect, useId, useState } from 'react';
import { cn } from '../../lib/cn';

const SIZE_PX = {
  sm: 48,
  md: 72,
  lg: 96,
  xl: 128,
  '2xl': 200,
} as const;

const DEFAULT_STROKE: Record<keyof typeof SIZE_PX, number> = {
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  '2xl': 16,
};

/** Gradient stops per tone (start -> end along the arc). */
const TONE_STOPS = {
  primary: ['color-mix(in srgb, var(--color-primary) 70%, white)', 'var(--color-primary)'],
  success: ['color-mix(in srgb, var(--color-success) 65%, white)', 'var(--color-success)'],
  accent: ['#FFB020', 'var(--color-accent-bright)'],
} as const;

type Tone = keyof typeof TONE_STOPS;

export interface ProgressRingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'> {
  value: number;
  max?: number;
  size?: keyof typeof SIZE_PX;
  /** Stroke width in px. Defaults scale with `size`. */
  strokeWidth?: number;
  label?: string;
  /** Arc color. Defaults to `primary`. */
  tone?: Tone;
  /**
   * When the ring is full, switch to the success gradient and add a soft glow.
   * Defaults to true.
   */
  celebrateOnComplete?: boolean;
  /** Animate the fill from 0 on mount and on change. Defaults to true. */
  animated?: boolean;
  /** Class for the background track circle (e.g. `stroke-white/20` on brand cards). */
  trackClassName?: string;
  /** Content rendered in the center of the ring. */
  children?: React.ReactNode;
}

/**
 * Circular SVG progress indicator with a center slot: rounded caps, gradient
 * arc, visible track, animated fill and a glow when complete.
 */
export function ProgressRing({
  value,
  max = 100,
  size = 'md',
  strokeWidth,
  label,
  tone = 'primary',
  celebrateOnComplete = true,
  animated = true,
  trackClassName,
  className,
  children,
  style,
  ...props
}: ProgressRingProps) {
  const gradientId = `pr-${useId().replace(/:/g, '')}`;
  const px = SIZE_PX[size];
  const sw = strokeWidth ?? DEFAULT_STROKE[size];
  const radius = (px - sw) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(Math.max(value, 0), max);
  const pct = max === 0 ? 0 : clamped / max;
  const complete = pct >= 1;
  const activeTone: Tone = complete && celebrateOnComplete ? 'success' : tone;
  const [start, end] = TONE_STOPS[activeTone];

  // Start empty and fill on the next frame so the arc animates in on mount.
  const [shown, setShown] = useState(animated ? 0 : pct);
  useEffect(() => {
    if (!animated) {
      setShown(pct);
      return;
    }
    const raf = requestAnimationFrame(() => setShown(pct));
    return () => cancelAnimationFrame(raf);
  }, [pct, animated]);

  const offset = circumference * (1 - shown);
  const glow =
    complete && celebrateOnComplete
      ? 'drop-shadow(0 0 6px color-mix(in srgb, var(--color-success) 55%, transparent))'
      : undefined;

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
      className={cn('relative inline-flex shrink-0 items-center justify-center', className)}
      style={{ width: px, height: px, ...style }}
      {...props}
    >
      <svg
        width={px}
        height={px}
        viewBox={`0 0 ${px} ${px}`}
        className="-rotate-90 overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: start }} />
            <stop offset="100%" style={{ stopColor: end }} />
          </linearGradient>
        </defs>
        <circle
          cx={px / 2}
          cy={px / 2}
          r={radius}
          fill="none"
          strokeWidth={sw}
          className={cn('stroke-border-subtle', trackClassName)}
        />
        <circle
          cx={px / 2}
          cy={px / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          opacity={shown === 0 ? 0 : 1}
          className="transition-[stroke-dashoffset,filter] duration-slowest ease-emphasized"
          style={{ filter: glow }}
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          {children}
        </div>
      )}
    </div>
  );
}
