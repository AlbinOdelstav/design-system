import { BarChart, Card } from '@albin/ui';
import { ShowcaseSection } from '../../components/ShowcaseSection';

export const meta = { name: 'BarChart', category: 'atoms', order: 31 } as const;

const WEEK = [
  { label: 'Mon', value: 20 },
  { label: 'Tue', value: 22 },
  { label: 'Wed', value: 0 },
  { label: 'Thu', value: 26 },
  { label: 'Fri', value: 28 },
  { label: 'Sat', value: 30 },
  { label: 'Sun', value: 31, highlight: true },
];

export default function Demo() {
  return (
    <div className="flex flex-col gap-8">
      <ShowcaseSection title="Weekly reps with goal line and highlighted today">
        <Card padded className="w-full max-w-lg">
          <BarChart data={WEEK} goal={25} showValues label="Push-ups per day this week" />
        </Card>
      </ShowcaseSection>
      <ShowcaseSection title="Muted tone, no values, compact">
        <div className="w-full max-w-lg">
          <BarChart
            data={Array.from({ length: 30 }, (_, i) => ({
              label: i % 5 === 0 ? String(i + 1) : '',
              srLabel: `Day ${i + 1}`,
              value: i + 1,
              highlight: i === 29,
            }))}
            height={96}
            tone="muted"
            label="Reps per challenge day"
          />
        </div>
      </ShowcaseSection>
    </div>
  );
}
