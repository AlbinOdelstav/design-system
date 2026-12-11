import { CalendarCheck, Flame, Trophy, TrendingUp } from 'lucide-react';
import { Sparkline, StatTile } from '@albin/ui';
import { ShowcaseSection } from '../../components/ShowcaseSection';

export const meta = { name: 'StatTile', category: 'atoms', order: 12.5 } as const;

export default function Demo() {
  return (
    <ShowcaseSection title="KPI tiles: icon, value + unit, trend, footer slot">
      <div className="grid w-full grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile
          label="Current streak"
          value={12}
          unit="days"
          tone="accent"
          icon={<Flame />}
          trend={{ direction: 'up', label: '+3' }}
        />
        <StatTile label="Best streak" value={21} unit="days" tone="warning" icon={<Trophy />} />
        <StatTile
          label="Days done"
          value="18/30"
          tone="success"
          icon={<CalendarCheck />}
          description="60% of the challenge"
        />
        <StatTile
          label="Total reps"
          value="1,240"
          icon={<TrendingUp />}
          trend={{ direction: 'up', label: '12%' }}
          variant="elevated"
        >
          <Sparkline data={[8, 10, 9, 12, 14, 13, 16, 18, 17, 20]} label="Reps per day, last 10 days, trending up" />
        </StatTile>
      </div>
    </ShowcaseSection>
  );
}
