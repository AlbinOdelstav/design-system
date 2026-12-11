import { cn } from '../../lib/cn';

export interface BottomNavItem {
  key: string;
  label: React.ReactNode;
  icon: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  href?: string;
}

export interface BottomNavProps extends React.HTMLAttributes<HTMLElement> {
  items: BottomNavItem[];
}

/**
 * Mobile bottom navigation bar: translucent glass surface, pill indicator
 * behind the active icon, safe-area aware. Items have a 44px+ tap target.
 */
export function BottomNav({ items, className, ...props }: BottomNavProps) {
  return (
    <nav
      aria-label="Primary"
      className={cn(
        'surface-glass flex h-[calc(4rem+env(safe-area-inset-bottom))] items-stretch border-t border-border-subtle px-2 pb-[env(safe-area-inset-bottom)]',
        className,
      )}
      {...props}
    >
      {items.map((item) => {
        const content = (
          <>
            <span
              className={cn(
                'flex h-7 w-14 items-center justify-center rounded-full transition-[background-color,transform] duration-normal ease-out [&_svg]:h-5 [&_svg]:w-5',
                item.active ? 'bg-primary-subtle text-primary' : 'group-active:scale-90',
              )}
            >
              {item.icon}
            </span>
            <span
              className={cn(
                'text-label-sm tracking-snug',
                item.active ? 'font-semibold text-text' : 'font-medium',
              )}
            >
              {item.label}
            </span>
          </>
        );
        const cls = cn(
          'group flex min-h-[44px] flex-1 flex-col items-center justify-center gap-1 rounded-lg py-1 transition-colors duration-fast ease-out focus-visible:outline-none focus-visible:shadow-focus',
          item.active ? 'text-primary' : 'text-text-subtle hover:text-text',
        );
        return item.href ? (
          <a
            key={item.key}
            href={item.href}
            aria-current={item.active ? 'page' : undefined}
            className={cls}
            onClick={item.onClick}
          >
            {content}
          </a>
        ) : (
          <button
            key={item.key}
            type="button"
            aria-current={item.active ? 'page' : undefined}
            className={cls}
            onClick={item.onClick}
          >
            {content}
          </button>
        );
      })}
    </nav>
  );
}
