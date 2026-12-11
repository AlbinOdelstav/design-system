import { cn } from '../../lib/cn';
import { Card } from '../Card/Card';
import { StatDelta } from '../Stat/Stat';

const ICON_TONE = {
  primary: 'bg-primary-subtle text-primary',
  accent: 'bg-accent-subtle text-accent',
  success: 'bg-success-subtle text-success',
  warning: 'bg-warning-subtle text-warning',
  neutral: 'bg-bg-subtle text-text-muted',
} as const;

export interface StatTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'> {
  /** Short sentence-case label, e.g. "Best streak". */
  label: React.ReactNode;
  /** The number (or short text) to feature. */
  value: React.ReactNode;
  /** Unit shown after the value in a smaller weight, e.g. "days". */
  unit?: React.ReactNode;
  /** Icon element shown in a tinted tile. */
  icon?: React.ReactNode;
  /** Icon tile color. Defaults to `primary`. */
  tone?: keyof typeof ICON_TONE;
  /** Optional trend pill. */
  trend?: { direction: 'up' | 'down' | 'flat'; label: React.ReactNode };
  /** Supporting line under the value. */
  description?: React.ReactNode;
  /** Card surface. Defaults to `default`. */
  variant?: 'default' | 'elevated' | 'outline';
  /** Extra content at the bottom (e.g. a Sparkline). */
  children?: React.ReactNode;
}

/** KPI tile: icon + label, big tabular value with unit, optional trend and footer slot. */
export function StatTile({
  label,
  value,
  unit,
  icon,
  tone = 'primary',
  trend,
  description,
  variant = 'default',
  className,
  children,
  ...props
}: StatTileProps) {
  return (
    <Card variant={variant} className={cn('flex flex-col gap-3 p-4 sm:p-5', className)} {...props}>
      {(icon || trend) && (
        <div className="flex items-center justify-between gap-2">
          {icon ? (
            <span
              aria-hidden="true"
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-md [&_svg]:h-4 [&_svg]:w-4',
                ICON_TONE[tone],
              )}
            >
              {icon}
            </span>
          ) : (
            <span />
          )}
          {trend && <StatDelta direction={trend.direction}>{trend.label}</StatDelta>}
        </div>
      )}
      <div>
        <p className="text-label font-medium text-text-muted">{label}</p>
        <div className="mt-0.5 font-display text-h1 font-bold text-text numeric">
          {value}
          {unit && (
            <span className="ml-1 text-body font-semibold tracking-normal text-text-muted">
              {unit}
            </span>
          )}
        </div>
        {description && <p className="mt-1 text-body-sm text-text-muted">{description}</p>}
      </div>
      {children}
    </Card>
  );
}
