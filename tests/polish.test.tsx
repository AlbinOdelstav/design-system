import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  BarChart,
  CalendarGrid,
  Confetti,
  ProgressRing,
  StatTile,
  cn,
  themeVars,
  tokens,
} from '@albin/ui';

describe('tokens', () => {
  it('keeps every light color key in the dark theme', () => {
    expect(Object.keys(tokens.colorsDark).sort()).toEqual(Object.keys(tokens.colors).sort());
  });

  it('emits new tokens as CSS variables', () => {
    const vars = themeVars('light');
    expect(vars['--color-accent']).toBeDefined();
    expect(vars['--color-surface-sunken']).toBeDefined();
    expect(vars['--gradient-primary']).toContain('linear-gradient');
  });
});

describe('cn', () => {
  it('lets a custom shadow be overridden', () => {
    expect(cn('shadow-button', 'shadow-none')).toBe('shadow-none');
  });
  it('keeps font family and numeric utility together', () => {
    expect(cn('font-display', 'font-bold', 'numeric')).toBe('font-display font-bold numeric');
  });
});

describe('ProgressRing', () => {
  it('clamps and exposes aria values', () => {
    render(<ProgressRing value={140} max={100} label="Today" />);
    const ring = screen.getByRole('progressbar', { name: 'Today' });
    expect(ring).toHaveAttribute('aria-valuenow', '100');
  });
});

describe('CalendarGrid', () => {
  it('names every day so status is not color-only', () => {
    render(
      <CalendarGrid
        label="Challenge"
        days={[
          { key: '1', status: 'done', label: 1, description: 'Day 1: done' },
          { key: '2', status: 'today', label: 2, description: 'Day 2: today' },
        ]}
      />,
    );
    expect(screen.getByRole('img', { name: 'Day 1: done' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Day 2: today' })).toHaveAttribute('aria-current', 'date');
  });

  it('renders buttons when clickable', () => {
    const onDayClick = vi.fn();
    render(
      <CalendarGrid
        days={[{ key: '1', status: 'done', description: 'Day 1: done' }]}
        onDayClick={onDayClick}
      />,
    );
    screen.getByRole('button', { name: 'Day 1: done' }).click();
    expect(onDayClick).toHaveBeenCalledOnce();
  });
});

describe('BarChart', () => {
  it('includes an accessible data table', () => {
    render(<BarChart label="Reps" data={[{ label: 'Mon', value: 20 }]} />);
    expect(screen.getByRole('table', { name: 'Reps' })).toBeInTheDocument();
    expect(screen.getByRole('rowheader', { name: 'Mon' })).toBeInTheDocument();
  });
});

describe('Confetti', () => {
  it('renders nothing and completes at once under reduced motion', () => {
    const matchMedia = vi.fn().mockReturnValue({ matches: true });
    vi.stubGlobal('matchMedia', matchMedia);
    const onComplete = vi.fn();
    const { container } = render(<Confetti active onComplete={onComplete} />);
    expect(container).toBeEmptyDOMElement();
    expect(onComplete).toHaveBeenCalledOnce();
    vi.unstubAllGlobals();
  });
});

describe('StatTile', () => {
  it('shows label, value and unit', () => {
    render(<StatTile label="Best streak" value={21} unit="days" />);
    expect(screen.getByText('Best streak')).toBeInTheDocument();
    expect(screen.getByText('21')).toBeInTheDocument();
    expect(screen.getByText('days')).toBeInTheDocument();
  });
});
