import { Check } from 'lucide-react';
import { cn } from '../../lib/cn';

export type CalendarDayStatus = 'done' | 'partial' | 'missed' | 'today' | 'future' | 'empty';

export interface CalendarDay {
  /** Stable key (e.g. ISO date). */
  key: string;
  status: CalendarDayStatus;
  /** Short text inside the cell (e.g. day-of-month or challenge day number). */
  label?: React.ReactNode;
  /** Accessible description, e.g. "December 3: completed, 24 reps". Required for a11y. */
  description: string;
  /** For `today`: whether today's goal is already done (shows the done style + ring). */
  done?: boolean;
}

export interface CalendarGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onClick'> {
  days: CalendarDay[];
  /** Columns in the grid. Defaults to 7 (a week per row). */
  columns?: number;
  /** Optional column headers, e.g. ['M','T','W','T','F','S','S']. */
  weekdayLabels?: React.ReactNode[];
  /** Cell size. `md` (default) fits a phone-width month; `sm` for compact heatmaps. */
  size?: 'sm' | 'md';
  /** Show a check icon in completed cells instead of the label. */
  showCheck?: boolean;
  /** Makes cells buttons. */
  onDayClick?: (day: CalendarDay) => void;
  /** Accessible name of the grid. */
  label?: string;
}

const STATUS = {
  done: 'bg-primary bg-gradient-primary text-primary-fg shadow-button',
  partial: 'bg-primary-subtle text-primary-subtle-fg',
  missed: 'bg-danger-subtle text-danger-subtle-fg',
  today:
    "bg-surface text-text ring-2 ring-inset ring-primary font-bold before:absolute before:inset-0 before:rounded-[inherit] before:animate-glow-pulse before:content-['']",
  future: 'border border-dashed border-border bg-transparent text-text-subtle',
  empty: 'bg-bg-subtle text-text-subtle',
} as const;

/**
 * Day grid / streak calendar: one cell per day, colored by status (done,
 * partial, missed, today, future). Status is also in each cell's accessible
 * name, so color is never the only signal.
 */
export function CalendarGrid({
  days,
  columns = 7,
  weekdayLabels,
  size = 'md',
  showCheck = false,
  onDayClick,
  label = 'Calendar',
  className,
  style,
  ...props
}: CalendarGridProps) {
  const cell = cn(
    'relative flex aspect-square w-full items-center justify-center font-semibold tabular-nums transition-[transform,box-shadow] duration-fast ease-out',
    size === 'md' ? 'rounded-md text-label-sm' : 'rounded-sm text-[0.625rem]',
  );
  const gridStyle = { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, ...style };

  return (
    <div className={cn('w-full', className)} {...props}>
      {weekdayLabels && (
        <div
          aria-hidden="true"
          className={cn('mb-2 grid', size === 'md' ? 'gap-1.5' : 'gap-1')}
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {weekdayLabels.map((w, i) => (
            <span key={i} className="text-center text-caption font-medium text-text-subtle">
              {w}
            </span>
          ))}
        </div>
      )}
      <ol
        aria-label={label}
        className={cn('grid', size === 'md' ? 'gap-1.5' : 'gap-1')}
        style={gridStyle}
      >
        {days.map((day) => {
          const look =
            day.status === 'today' && day.done
              ? cn(STATUS.done, 'ring-2 ring-primary ring-offset-2 ring-offset-surface')
              : STATUS[day.status];
          const showsCheck =
            showCheck && (day.status === 'done' || (day.status === 'today' && day.done));
          const inner = showsCheck ? (
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" focusable={false} />
          ) : (
            <span aria-hidden="true">{day.label}</span>
          );
          return (
            <li key={day.key} className="min-w-0">
              {onDayClick ? (
                <button
                  type="button"
                  aria-label={day.description}
                  aria-current={day.status === 'today' ? 'date' : undefined}
                  onClick={() => onDayClick(day)}
                  className={cn(
                    cell,
                    look,
                    'hover:scale-105 focus-visible:outline-none focus-visible:shadow-focus active:scale-95',
                  )}
                >
                  {inner}
                </button>
              ) : (
                <div
                  role="img"
                  aria-label={day.description}
                  aria-current={day.status === 'today' ? 'date' : undefined}
                  title={day.description}
                  className={cn(cell, look)}
                >
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export interface CalendarLegendProps extends React.HTMLAttributes<HTMLUListElement> {
  /** Which statuses to show, with their labels. */
  items?: { status: CalendarDayStatus; label: React.ReactNode }[];
}

/** Small legend explaining CalendarGrid colors. */
export function CalendarLegend({
  items = [
    { status: 'done', label: 'Done' },
    { status: 'missed', label: 'Missed' },
    { status: 'today', label: 'Today' },
  ],
  className,
  ...props
}: CalendarLegendProps) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-x-4 gap-y-1', className)} {...props}>
      {items.map((item) => (
        <li key={item.status} className="flex items-center gap-1.5 text-caption text-text-muted">
          <span
            aria-hidden="true"
            className={cn('h-3 w-3 rounded-[3px]', STATUS[item.status], 'shadow-none before:hidden')}
          />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
