import { tokens } from '@albin/ui';
import { ShowcaseSection } from '../../components/ShowcaseSection';

export const meta = { name: 'Tokens', category: 'atoms', order: 0 } as const;

const GROUPS: { title: string; keys: string[] }[] = [
  { title: 'Surfaces', keys: ['bg-base', 'bg-subtle', 'surface', 'surface-raised', 'surface-sunken'] },
  { title: 'Text', keys: ['text', 'text-muted', 'text-subtle', 'text-placeholder'] },
  {
    title: 'Brand & accent',
    keys: ['primary', 'primary-hover', 'primary-subtle', 'accent', 'accent-bright', 'accent-subtle'],
  },
  { title: 'Status', keys: ['success', 'success-subtle', 'warning', 'warning-subtle', 'danger', 'danger-subtle'] },
];

export default function Demo() {
  return (
    <div className="flex flex-col gap-8">
      {GROUPS.map((g) => (
        <ShowcaseSection key={g.title} title={g.title} description="Toggle dark mode to see the dark theme values.">
          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {g.keys.map((k) => (
              <div key={k} className="overflow-hidden rounded-md border border-border-subtle">
                <div className="h-14" style={{ background: `var(--color-${k})` }} />
                <div className="px-2 py-1.5">
                  <p className="text-label-sm font-semibold text-text">{k}</p>
                  <p className="text-caption text-text-muted">{tokens.colors[k]}</p>
                </div>
              </div>
            ))}
          </div>
        </ShowcaseSection>
      ))}
      <ShowcaseSection title="Gradients">
        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-5">
          {Object.keys(tokens.gradient).map((k) => (
            <div key={k} className="overflow-hidden rounded-md border border-border-subtle">
              <div className="h-16" style={{ background: `var(--gradient-${k})` }} />
              <p className="px-2 py-1.5 text-label-sm font-semibold text-text">bg-gradient-{k}</p>
            </div>
          ))}
        </div>
      </ShowcaseSection>
      <ShowcaseSection title="Elevation">
        {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
          <div
            key={s}
            className="flex h-20 w-28 items-center justify-center rounded-lg bg-surface text-label font-semibold text-text-muted"
            style={{ boxShadow: `var(--shadow-${s})` }}
          >
            {s}
          </div>
        ))}
      </ShowcaseSection>
      <ShowcaseSection title="Type">
        <div className="flex flex-col gap-2">
          <p className="font-display text-display-xl font-extrabold tracking-tighter text-text numeric">1,240</p>
          <p className="font-display text-display font-extrabold tracking-tighter text-text">Push every day.</p>
          <p className="text-h1 font-bold tracking-tighter text-text">Heading 1</p>
          <p className="text-h2 font-bold tracking-tight text-text">Heading 2</p>
          <p className="text-body text-text-muted">
            Body text in Inter with cv02/cv03/cv04/cv11 — 0123456789
          </p>
          <p className="text-body text-text-muted numeric">Numeric: 0123456789 (tnum + ss01)</p>
        </div>
      </ShowcaseSection>
    </div>
  );
}
