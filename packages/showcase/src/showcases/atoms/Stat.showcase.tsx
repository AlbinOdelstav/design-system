import { Card, Stat, StatDelta, StatLabel, StatValue } from '@albin/ui';
import { ShowcaseSection } from '../../components/ShowcaseSection';

export const meta = { name: 'Stat', category: 'atoms', order: 12 } as const;

export default function Demo() {
  return (
    <div className="flex flex-col gap-8">
      <ShowcaseSection title="Stat with delta">
        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3">
          <Card padded>
            <Stat>
              <StatLabel>Total volume</StatLabel>
              <StatValue>96,200</StatValue>
              <StatDelta direction="up">+8%</StatDelta>
            </Stat>
          </Card>
          <Card padded>
            <Stat>
              <StatLabel>Avg session</StatLabel>
              <StatValue>
                48<span>min</span>
              </StatValue>
              <StatDelta direction="down">-2m</StatDelta>
            </Stat>
          </Card>
          <Card padded>
            <Stat>
              <StatLabel>Workouts</StatLabel>
              <StatValue>18</StatValue>
              <StatDelta direction="flat" appearance="inline">
                same as last week
              </StatDelta>
            </Stat>
          </Card>
        </div>
      </ShowcaseSection>
      <ShowcaseSection title="Value sizes">
        <Stat>
          <StatLabel>sm</StatLabel>
          <StatValue size="sm">1,240</StatValue>
        </Stat>
        <Stat>
          <StatLabel>md (default)</StatLabel>
          <StatValue>1,240</StatValue>
        </Stat>
        <Stat>
          <StatLabel>lg</StatLabel>
          <StatValue size="lg">
            1,240<span>reps</span>
          </StatValue>
        </Stat>
      </ShowcaseSection>
    </div>
  );
}
