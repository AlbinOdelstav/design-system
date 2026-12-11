import { Flame } from 'lucide-react';
import { cn } from '../../lib/cn';

const SIZE = {
  sm: { root: 'gap-1.5 py-1 pl-1 pr-2.5 text-label-sm', icon: 'h-5 w-5', svg: 'h-3 w-3' },
  md: { root: 'gap-2 py-1 pl-1 pr-3 text-label', icon: 'h-7 w-7', svg: 'h-4 w-4' },
  lg: { root: 'gap-2.5 py-1.5 pl-1.5 pr-4 text-body-lg', icon: 'h-9 w-9', svg: 'h-5 w-5' },
} as const;

export interface StreakBadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color'> {
  /** Current streak length. */
  count: number;
  /** Unit text after the number. Defaults to "day streak". */
  unit?: React.ReactNode;
  size?: keyof typeof SIZE;
  /** Greys the flame out (e.g. streak not yet extended today). */
  inactive?: boolean;
}

/** Flame + streak count pill: the "energy" moment of the app. */
export function StreakBadge({
  count,
  unit = 'day streak',
  size = 'md',
  inactive = false,
  className,
  ...props
}: StreakBadgeProps) {
  const s = SIZE[size];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-semibold tracking-snug',
        inactive ? 'bg-bg-subtle text-text-muted' : 'bg-accent-subtle text-accent-subtle-fg',
        s.root,
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          'flex shrink-0 items-center justify-center rounded-full text-white',
          inactive ? 'bg-border-strong' : 'bg-accent-bright bg-gradient-accent shadow-glow-accent',
          s.icon,
        )}
      >
        <Flame className={cn(s.svg, 'fill-current')} strokeWidth={2.25} focusable={false} />
      </span>
      <span className="numeric font-bold">{count}</span>
      <span className="font-medium">{unit}</span>
    </span>
  );
}
