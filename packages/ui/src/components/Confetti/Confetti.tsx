import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';

const COLORS = [
  'var(--color-primary)',
  'var(--color-accent-bright)',
  'var(--color-success)',
  '#FFB020',
  '#A78BFA',
  '#38BDF8',
];

interface Piece {
  id: number;
  left: number;
  w: number;
  h: number;
  round: boolean;
  color: string;
  x: number;
  r: number;
  dur: number;
  delay: number;
}

function makePieces(count: number): Piece[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    w: 6 + Math.random() * 5,
    h: 9 + Math.random() * 7,
    round: Math.random() < 0.3,
    color: COLORS[id % COLORS.length],
    x: (Math.random() - 0.5) * 240,
    r: (Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 540),
    dur: 1400 + Math.random() * 1100,
    delay: Math.random() * 300,
  }));
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
}

export interface ConfettiProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Fires a burst each time this turns true. */
  active: boolean;
  /** Number of pieces. Defaults to 90. */
  pieces?: number;
  /** Called when the burst is over (immediately when reduced motion is on). */
  onComplete?: () => void;
}

/**
 * Celebration confetti rain over the viewport. Pure CSS animation, no
 * dependencies, pointer-events-none, aria-hidden. Renders nothing when the
 * user prefers reduced motion — pair it with a text/toast confirmation.
 */
export function Confetti({ active, pieces = 90, onComplete, className, ...props }: ConfettiProps) {
  const [burst, setBurst] = useState<Piece[] | null>(null);
  const done = useRef(onComplete);
  done.current = onComplete;

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      done.current?.();
      return;
    }
    const next = makePieces(pieces);
    setBurst(next);
    const total = Math.max(...next.map((p) => p.dur + p.delay));
    const t = window.setTimeout(() => {
      setBurst(null);
      done.current?.();
    }, total + 50);
    return () => window.clearTimeout(t);
  }, [active, pieces]);

  if (!burst) return null;
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none fixed inset-0 z-[60] overflow-hidden', className)}
      {...props}
    >
      {burst.map((p) => (
        <span
          key={p.id}
          className={cn('absolute top-[-16px] block animate-confetti', p.round ? 'rounded-full' : 'rounded-[2px]')}
          style={
            {
              left: `${p.left}%`,
              width: p.w,
              height: p.round ? p.w : p.h,
              backgroundColor: p.color,
              animationDuration: `${p.dur}ms`,
              animationDelay: `${p.delay}ms`,
              '--confetti-x': `${p.x}px`,
              '--confetti-y': '105vh',
              '--confetti-r': `${p.r}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
