import { cn } from '../../lib/cn';

export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Trailing actions (buttons, etc.). */
  actions?: React.ReactNode;
  /** Content above the title (breadcrumb, back link). */
  above?: React.ReactNode;
  /** Small kicker line above the title (e.g. today's date). */
  eyebrow?: React.ReactNode;
}

/** Page title block. Renders the single h1 for a view. */
export function PageHeader({
  title,
  description,
  actions,
  above,
  eyebrow,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-3', className)} {...props}>
      {above}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {eyebrow && (
            <p className="mb-1 text-label font-semibold tracking-snug text-primary">{eyebrow}</p>
          )}
          <h1 className="font-display text-h1 font-bold tracking-tighter text-text">{title}</h1>
          {description && <p className="mt-1.5 text-body text-text-muted">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
