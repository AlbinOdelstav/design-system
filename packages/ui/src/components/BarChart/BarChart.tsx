import { cn } from '../../lib/cn';

export interface BarDatum {
  label: React.ReactNode;
  value: number;
  /** Emphasize this bar (e.g. today). */
  highlight?: boolean;
  /** Plain-text label for screen readers if `label` is not a string. */
  srLabel?: string;
}

export interface BarChartProps extends React.HTMLAttributes<HTMLElement> {
  data: BarDatum[];
  /** Chart height in px (bars area). Defaults to 160. */
  height?: number;
  /** Scale max. Defaults to the largest value (or goal, if bigger). */
  max?: number;
  /** Draws a dashed goal line at this value. */
  goal?: number;
  goalLabel?: string;
  /** Bar color. Highlighted bars always use the accent/primary gradient. */
  tone?: 'primary' | 'success' | 'muted';
  /** Show the value above each bar. */
  showValues?: boolean;
  formatValue?: (v: number) => string;
  /** Accessible title for the chart. */
  label: string;
  /** Animate bars growing in. Defaults to true. */
  animated?: boolean;
}

const BAR_TONE = {
  primary: 'bg-primary-subtle',
  success: 'bg-success-subtle',
  muted: 'bg-border',
} as const;

/**
 * Lightweight HTML/CSS bar chart (no chart library). Includes a visually
 * hidden data table so screen readers get the exact numbers.
 */
export function BarChart({
  data,
  height = 160,
  max,
  goal,
  goalLabel = 'Goal',
  tone = 'primary',
  showValues = false,
  formatValue = (v) => String(v),
  label,
  animated = true,
  className,
  ...props
}: BarChartProps) {
  const top = Math.max(max ?? 0, goal ?? 0, ...data.map((d) => d.value), 1);

  return (
    <figure className={cn('w-full', className)} {...props}>
      <div aria-hidden="true" className="relative" style={{ height }}>
        {goal != null && (
          <div
            className="pointer-events-none absolute inset-x-0 z-10 border-t border-dashed border-text-subtle"
            style={{ bottom: `${(goal / top) * 100}%` }}
          >
            <span className="absolute -top-2.5 right-0 rounded-sm bg-surface px-1 text-caption font-medium text-text-muted">
              {goalLabel} {formatValue(goal)}
            </span>
          </div>
        )}
        <div className="flex h-full items-end gap-1.5 sm:gap-2">
          {data.map((d, i) => {
            const pct = Math.max(0, Math.min(1, d.value / top)) * 100;
            return (
              <div key={i} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
                {showValues && (
                  <span
                    className={cn(
                      'text-caption font-semibold tabular-nums',
                      d.highlight ? 'text-text' : 'text-text-muted',
                    )}
                  >
                    {formatValue(d.value)}
                  </span>
                )}
                <div
                  className={cn(
                    'w-full max-w-10 origin-bottom rounded-t-md rounded-b-sm',
                    d.highlight ? 'bg-primary bg-gradient-primary shadow-glow-primary' : BAR_TONE[tone],
                    animated && 'animate-grow-y',
                  )}
                  style={{
                    height: `${pct}%`,
                    minHeight: d.value > 0 ? 4 : 0,
                    animationDelay: animated ? `${i * 40}ms` : undefined,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
      <div aria-hidden="true" className="mt-2 flex gap-1.5 sm:gap-2">
        {data.map((d, i) => (
          <span
            key={i}
            className={cn(
              'min-w-0 flex-1 whitespace-nowrap text-center text-caption',
              d.highlight ? 'font-semibold text-text' : 'text-text-subtle',
            )}
          >
            {d.label}
          </span>
        ))}
      </div>
      <figcaption className="sr-only">{label}</figcaption>
      <table className="sr-only">
        <caption>{label}</caption>
        <tbody>
          {data.map((d, i) => (
            <tr key={i}>
              <th scope="row">{d.srLabel ?? (typeof d.label === 'string' ? d.label : `#${i + 1}`)}</th>
              <td>{formatValue(d.value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
