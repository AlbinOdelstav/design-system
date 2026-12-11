import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';

const badge = cva(
  'inline-flex items-center gap-1 whitespace-nowrap rounded-full font-semibold tracking-snug [&_svg]:h-3.5 [&_svg]:w-3.5 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-primary-subtle text-primary-subtle-fg',
        secondary: 'bg-secondary-subtle text-secondary-subtle-fg',
        success: 'bg-success-subtle text-success-subtle-fg',
        warning: 'bg-warning-subtle text-warning-subtle-fg',
        danger: 'bg-danger-subtle text-danger-subtle-fg',
        neutral: 'bg-bg-subtle text-text-muted ring-1 ring-inset ring-border-subtle',
        /** Streak / flame highlight. */
        accent: 'bg-accent-subtle text-accent-subtle-fg',
        /** Solid, high-emphasis (e.g. "New", counts on nav). */
        solid: 'bg-primary text-primary-fg',
        /** Outline only, for low-emphasis meta. */
        outline: 'bg-transparent text-text-muted ring-1 ring-inset ring-border',
      },
      size: {
        sm: 'px-2 py-0.5 text-label-sm',
        md: 'px-2.5 py-1 text-label',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'sm',
    },
  },
);

export interface BadgeProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color'>,
    VariantProps<typeof badge> {
  /** Small leading status dot in the current text color. */
  dot?: boolean;
}

/** Compact status/label pill. */
export function Badge({ variant, size, dot, className, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badge({ variant, size }), className)} {...props}>
      {dot && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
