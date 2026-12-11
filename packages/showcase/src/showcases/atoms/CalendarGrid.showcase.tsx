import { CalendarGrid, CalendarLegend, type CalendarDay, useToast } from '@albin/ui';
import { ShowcaseSection } from '../../components/ShowcaseSection';

export const meta = { name: 'CalendarGrid', category: 'atoms', order: 29 } as const;

const STATUSES: CalendarDay['status'][] = [
  'done', 'done', 'done', 'missed', 'done', 'done', 'done',
  'done', 'partial', 'done', 'done', 'done', 'missed', 'done',
  'done', 'done', 'done', 'done', 'today',
];

const challenge: CalendarDay[] = Array.from({ length: 30 }, (_, i) => {
  const status = STATUSES[i] ?? 'future';
  const day = i + 1;
  return {
    key: `day-${day}`,
    status,
    label: day,
    description: `Day ${day}: ${status === 'today' ? 'today, not done yet' : status}`,
  };
});

export default function Demo() {
  const { toast } = useToast();
  return (
    <div className="flex flex-col gap-8">
      <ShowcaseSection title="30-day challenge (7 columns, weekday labels, legend)">
        <div className="flex w-full max-w-sm flex-col gap-4">
          <CalendarGrid
            days={challenge}
            weekdayLabels={['M', 'T', 'W', 'T', 'F', 'S', 'S']}
            label="Challenge progress"
          />
          <CalendarLegend
            items={[
              { status: 'done', label: 'Done' },
              { status: 'partial', label: 'Partial' },
              { status: 'missed', label: 'Missed' },
              { status: 'today', label: 'Today' },
              { status: 'future', label: 'Upcoming' },
            ]}
          />
        </div>
      </ShowcaseSection>
      <ShowcaseSection title="Compact heatmap, checks, clickable">
        <div className="w-full max-w-xl">
          <CalendarGrid
            days={challenge.map((d) => (d.status === 'today' ? { ...d, done: true } : d))}
            columns={15}
            size="sm"
            showCheck
            label="Challenge heatmap"
            onDayClick={(d) => toast({ title: d.description })}
          />
        </div>
      </ShowcaseSection>
    </div>
  );
}
