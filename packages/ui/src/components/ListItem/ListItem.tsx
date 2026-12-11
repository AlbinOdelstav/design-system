import { cva, type VariantProps } from 'class-variance-authority';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../lib/cn';

const listItem = cva('flex min-h-14 items-center gap-3 px-4 py-3 text-body text-text', {
  variants: {
    interactive: {
      true: 'cursor-pointer transition-colors duration-fast ease-out hover:bg-bg-subtle active:bg-border-subtle focus-visible:outline-none focus-visible:shadow-focus',
      false: '',
    },
  },
  defaultVariants: { interactive: false },
});

export interface ListItemProps
  extends React.LiHTMLAttributes<HTMLLIElement>,
    VariantProps<typeof listItem> {
  /** Leading slot (icon, avatar). */
  left?: React.ReactNode;
  /** Trailing slot (badge, chevron, value). */
  right?: React.ReactNode;
  /** Secondary line under the main content. */
  description?: React.ReactNode;
  /** Shows a trailing chevron (defaults to false). */
  chevron?: boolean;
}

/** Row inside a List with left / center (children + description) / right slots. */
export function ListItem({
  interactive,
  left,
  right,
  description,
  chevron = false,
  className,
  children,
  ...props
}: ListItemProps) {
  return (
    <li className={cn(listItem({ interactive }), className)} {...props}>
      {left && <span className="flex shrink-0 items-center text-text-muted">{left}</span>}
      <span className="min-w-0 flex-1">
        <span className="block font-medium tracking-snug">{children}</span>
        {description && (
          <span className="mt-0.5 block text-body-sm text-text-muted">{description}</span>
        )}
      </span>
      {(right || chevron) && (
        <span className="flex shrink-0 items-center gap-2 text-text-muted">
          {right}
          {chevron && (
            <ChevronRight className="h-4 w-4 text-text-subtle" aria-hidden="true" focusable={false} />
          )}
        </span>
      )}
    </li>
  );
}
