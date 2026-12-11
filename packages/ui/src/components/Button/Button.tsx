import { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';
import { Spinner } from '../Spinner/Spinner';

const button = cva(
  [
    'relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold tracking-snug',
    'transition-[color,background-color,border-color,box-shadow,transform] duration-fast ease-out',
    'focus-visible:outline-none focus-visible:shadow-focus',
    'active:scale-[0.97] active:duration-instant',
    'disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none',
    '[&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-fg shadow-button hover:bg-primary-hover hover:shadow-glow-primary active:bg-primary-active',
        secondary:
          'bg-secondary-subtle text-secondary-subtle-fg hover:bg-border',
        outline:
          'border border-border bg-surface text-text shadow-xs hover:border-border-strong hover:bg-bg-subtle',
        ghost: 'bg-transparent text-text hover:bg-bg-subtle active:bg-border-subtle',
        danger:
          'bg-danger text-danger-fg shadow-button hover:bg-danger-hover focus-visible:shadow-focus-danger',
        /** Energetic flame accent: streak / celebration CTAs. */
        accent:
          'bg-accent text-accent-fg shadow-button hover:bg-accent-hover hover:shadow-glow-accent',
        /** Positive confirm, e.g. "Mark day complete". */
        success:
          'bg-success text-success-fg shadow-button hover:bg-success-hover hover:shadow-glow-success',
      },
      size: {
        sm: 'h-9 px-3.5 text-label-sm',
        md: 'h-11 px-5 text-label',
        lg: 'h-12 rounded-lg px-6 text-body',
        /** Hero CTA. */
        xl: 'h-14 rounded-lg px-8 text-body-lg',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'>,
    VariantProps<typeof button> {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  /** Shows a Spinner and disables interaction. */
  loading?: boolean;
}

/**
 * Primary action control. Variants, sizes, optional left/right icons,
 * fullWidth, and a loading state (Spinner + disabled).
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant,
    size,
    fullWidth,
    leftIcon,
    rightIcon,
    loading = false,
    disabled,
    className,
    children,
    type = 'button',
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(button({ variant, size, fullWidth }), className)}
      {...props}
    >
      {loading ? <Spinner size="sm" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
});
