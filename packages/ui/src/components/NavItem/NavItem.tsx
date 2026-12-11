import { cn } from '../../lib/cn';

export interface NavItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean;
  /** Leading icon slot. */
  icon?: React.ReactNode;
  /** Trailing badge / count slot. */
  badge?: React.ReactNode;
}

/**
 * Sidebar navigation item. Active = primary-subtle background, semibold label,
 * primary icon and a rail indicator on the sidebar edge.
 */
export function NavItem({ active, icon, badge, className, children, ...props }: NavItemProps) {
  return (
    <a
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group relative flex min-h-10 items-center gap-3 rounded-md px-3 py-2 text-label tracking-snug',
        'transition-colors duration-fast ease-out focus-visible:outline-none focus-visible:shadow-focus',
        active
          ? [
              'bg-primary-subtle font-semibold text-primary-subtle-fg',
              "before:absolute before:-left-3 before:top-1/2 before:h-5 before:w-[3px] before:-translate-y-1/2 before:rounded-r-full before:bg-primary before:content-['']",
            ]
          : 'font-medium text-text-muted hover:bg-bg-subtle hover:text-text',
        className,
      )}
      {...props}
    >
      {icon && (
        <span
          className={cn(
            'flex h-5 w-5 shrink-0 items-center justify-center transition-colors duration-fast',
            active ? 'text-primary' : 'text-text-subtle group-hover:text-text',
          )}
        >
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {badge && <span className="shrink-0">{badge}</span>}
    </a>
  );
}
