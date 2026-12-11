import { Sparkline } from '@albin/ui';
import { ShowcaseSection } from '../../components/ShowcaseSection';
import { PropRow } from '../../components/PropRow';

export const meta = { name: 'Sparkline', category: 'atoms', order: 30 } as const;

const DATA = [5, 8, 7, 11, 10, 14, 13, 17, 16, 21, 19, 24];

export default function Demo() {
  return (
    <ShowcaseSection title="Tones">
      {(['primary', 'accent', 'success', 'muted'] as const).map((tone) => (
        <PropRow key={tone} label={tone}>
          <div className="w-40">
            <Sparkline data={DATA} tone={tone} label={`Trend (${tone})`} />
          </div>
        </PropRow>
      ))}
      <PropRow label="no area, no dot">
        <div className="w-40">
          <Sparkline data={DATA} area={false} showLastDot={false} label="Trend" />
        </div>
      </PropRow>
    </ShowcaseSection>
  );
}
