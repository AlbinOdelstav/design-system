import { cn } from '../../lib/cn';

export interface TopBarProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title?: React.ReactNode;
  /** Leading slot (menu / back button). */
  left?: React.ReactNode;
  /** Trailing slot (actions, avatar). */
  right?: React.ReactNode;
}

/** Mobile top app bar (translucent glass) with leading / title / trailing slots. */
export function TopBar({ title, left, right, className, children, ...props }: TopBarProps) {
  return (
    <header
      className={cn(
        'surface-glass flex h-[calc(3.5rem+env(safe-area-inset-top))] items-center gap-2 border-b border-border-subtle px-4 pt-[env(safe-area-inset-top)]',
        className,
      )}
      {...props}
    >
      {left && <div className="flex shrink-0 items-center">{left}</div>}
      <div className="min-w-0 flex-1">
        {title && (
          <div className="truncate text-h4 font-bold tracking-tight text-text">{title}</div>
        )}
        {children}
      </div>
      {right && <div className="flex shrink-0 items-center gap-1">{right}</div>}
    </header>
  );
}
