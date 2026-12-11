import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import { cn } from '../../lib/cn';

export function Stat({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1', className)} {...props} />;
}

/** Quiet sentence-case label above a stat value. */
export function StatLabel({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('text-label-sm font-medium text-text-muted', className)}
      {...props}
    />
  );
}

export interface StatValueProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Visual scale. `md` (default) for tiles, `lg` for heroes, `sm` for dense grids. */
  size?: 'sm' | 'md' | 'lg';
}

const VALUE_SIZE = {
  sm: 'text-h3',
  md: 'text-h1',
  lg: 'text-display',
} as const;

/** Big tabular number. Unit text can be wrapped in a <span> child and stays smaller. */
export function StatValue({ size = 'md', className, ...props }: StatValueProps) {
  return (
    <div
      className={cn(
        'font-display font-bold numeric text-text',
        '[&>span]:ml-0.5 [&>span]:text-[0.5em] [&>span]:font-semibold [&>span]:tracking-normal [&>span]:text-text-muted',
        VALUE_SIZE[size],
        className,
      )}
      {...props}
    />
  );
}

export interface StatDeltaProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color'> {
  /** Trend direction; sets the icon and color. `flat` is neutral. */
  direction: 'up' | 'down' | 'flat';
  /** Render as a tinted pill (default) or bare inline text. */
  appearance?: 'pill' | 'inline';
}

const DELTA_TONE = {
  up: { pill: 'bg-success-subtle text-success-subtle-fg', inline: 'text-success-subtle-fg' },
  down: { pill: 'bg-danger-subtle text-danger-subtle-fg', inline: 'text-danger-subtle-fg' },
  flat: { pill: 'bg-bg-subtle text-text-muted', inline: 'text-text-muted' },
} as const;

/** Trend indicator with directional icon + semantic color (icon + text, not color alone). */
export function StatDelta({
  direction,
  appearance = 'pill',
  className,
  children,
  ...props
}: StatDeltaProps) {
  const Arrow = direction === 'up' ? ArrowUp : direction === 'down' ? ArrowDown : Minus;
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-0.5 text-label-sm font-semibold tabular-nums',
        appearance === 'pill' && 'rounded-full px-1.5 py-0.5',
        DELTA_TONE[direction][appearance],
        className,
      )}
      {...props}
    >
      <Arrow className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" focusable={false} />
      {children}
    </span>
  );
}
