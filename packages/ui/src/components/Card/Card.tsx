import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';

const card = cva('rounded-lg', {
  variants: {
    variant: {
      /** Default surface: hairline border + soft contact shadow. */
      default: 'border border-border-subtle bg-surface shadow-sm',
      /** Floating surface for hero / key metrics. */
      elevated: 'border border-border-subtle bg-surface bg-gradient-surface shadow-md',
      /** Flat, border only (dense lists, settings groups). */
      outline: 'border border-border bg-surface',
      /** Brand-tinted panel for highlights / tips. */
      tinted: 'border border-transparent bg-primary-subtle text-primary-subtle-fg',
      /** Recessed well inside another surface. */
      sunken: 'border border-border-subtle bg-surface-sunken shadow-inset',
      /** Bold brand gradient with white text (hero / today card). */
      brand: 'border border-transparent bg-primary bg-gradient-primary text-primary-fg shadow-glow-primary',
    },
    interactive: {
      true: [
        'cursor-pointer transition-[box-shadow,transform,border-color] duration-normal ease-out',
        'hover:-translate-y-0.5 hover:border-border hover:shadow-md focus-within:shadow-md',
        'active:translate-y-0 active:scale-[0.99]',
      ],
      false: '',
    },
    padded: {
      true: 'p-5',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'default',
    interactive: false,
    padded: false,
  },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof card> {}

/**
 * Surface container. `variant` picks the surface treatment (default, elevated,
 * outline, tinted, sunken, brand); `interactive` adds hover lift for clickable cards.
 */
export function Card({ variant, interactive, padded, className, ...props }: CardProps) {
  return <div className={cn(card({ variant, interactive, padded }), className)} {...props} />;
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 border-b border-border-subtle px-5 py-4 [&_h2]:tracking-snug [&_h3]:tracking-snug',
        className,
      )}
      {...props}
    />
  );
}

export function CardBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-5 py-4', className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-b-lg border-t border-border-subtle px-5 py-4',
        className,
      )}
      {...props}
    />
  );
}
