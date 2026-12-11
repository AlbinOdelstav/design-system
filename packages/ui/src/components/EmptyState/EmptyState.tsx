import { cn } from '../../lib/cn';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Illustration / icon slot. A bare icon is placed in a soft tinted tile. */
  illustration?: React.ReactNode;
  heading: React.ReactNode;
  /** Supporting copy. */
  description?: React.ReactNode;
  /** Primary call-to-action (and optional secondary) slot. */
  actions?: React.ReactNode;
  /**
   * Put the illustration in a tinted tile with a soft glow (default). Set to
   * false for full-size custom artwork.
   */
  framed?: boolean;
}

/** Centered empty-state with illustration slot, heading, copy and CTA. */
export function EmptyState({
  illustration,
  heading,
  description,
  actions,
  framed = true,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn('flex flex-col items-center px-4 py-10 text-center', className)}
      {...props}
    >
      {illustration && !framed && <div className="mb-5 text-primary">{illustration}</div>}
      {illustration && framed && (
        <div className="relative mb-5 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute h-24 w-24 rounded-full bg-primary-subtle opacity-60 blur-2xl"
          />
          <div className="relative flex min-h-16 min-w-16 items-center justify-center rounded-xl border border-border-subtle bg-surface text-primary shadow-md [&>svg]:h-7 [&>svg]:w-7">
            {illustration}
          </div>
        </div>
      )}
      <h2 className="text-h3 font-bold tracking-tight text-text">{heading}</h2>
      {description && (
        <p className="mt-2 max-w-[320px] text-body-sm text-text-muted">{description}</p>
      )}
      {actions && <div className="mt-6 flex flex-wrap items-center justify-center gap-3">{actions}</div>}
    </div>
  );
}
