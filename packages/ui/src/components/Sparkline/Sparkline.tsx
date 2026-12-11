import { useId } from 'react';
import { cn } from '../../lib/cn';

const TONE = {
  primary: 'var(--color-primary)',
  accent: 'var(--color-accent-bright)',
  success: 'var(--color-success)',
  muted: 'var(--color-text-subtle)',
} as const;

export interface SparklineProps extends Omit<React.SVGAttributes<SVGSVGElement>, 'values'> {
  /** Series values, oldest first. */
  data: number[];
  /** Pixel height. Width fills the container. Defaults to 40. */
  height?: number;
  tone?: keyof typeof TONE;
  /** Soft gradient fill under the line. Defaults to true. */
  area?: boolean;
  /** Dot on the last point. Defaults to true. */
  showLastDot?: boolean;
  /** Reveal the line left-to-right on mount. Defaults to true. */
  animated?: boolean;
  /** Accessible summary, e.g. "Reps per day, last 14 days, trending up". */
  label: string;
}

const VB_W = 100;

/** Tiny dependency-free SVG trend line. Decorative detail; always give a `label`. */
export function Sparkline({
  data,
  height = 40,
  tone = 'primary',
  area = true,
  showLastDot = true,
  animated = true,
  label,
  className,
  ...props
}: SparklineProps) {
  const id = `sp-${useId().replace(/:/g, '')}`;
  const color = TONE[tone];
  const pad = 3;
  const n = data.length;
  const min = Math.min(...data, 0);
  const max = Math.max(...data, 1);
  const span = max - min || 1;
  const pts = data.map((v, i) => {
    const x = n <= 1 ? VB_W : (i / (n - 1)) * VB_W;
    const y = pad + (1 - (v - min) / span) * (height - pad * 2);
    return [x, y] as const;
  });
  const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
  const fill = n > 0 ? `${line} L${VB_W},${height} L0,${height} Z` : '';
  const last = pts[n - 1];

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${VB_W} ${height}`}
      preserveAspectRatio="none"
      width="100%"
      height={height}
      className={cn('block overflow-visible', animated && 'animate-reveal-x', className)}
      {...props}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: color, stopOpacity: 0.24 }} />
          <stop offset="100%" style={{ stopColor: color, stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      {n > 1 && area && <path d={fill} fill={`url(#${id})`} stroke="none" />}
      {n > 1 && (
        <path
          d={line}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      )}
      {showLastDot && last && (
        // A circle would stretch with preserveAspectRatio="none"; a zero-length
        // round-capped line with a non-scaling stroke stays perfectly round.
        <path
          d={`M${last[0]},${last[1]} L${last[0]},${last[1]}`}
          stroke={color}
          strokeWidth={7}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      )}
    </svg>
  );
}
