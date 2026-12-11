import { Bell, Dumbbell } from 'lucide-react';
import { Badge, List, ListItem } from '@albin/ui';
import { ShowcaseSection } from '../../components/ShowcaseSection';

export const meta = { name: 'ListItem', category: 'atoms', order: 13.5 } as const;

export default function Demo() {
  return (
    <ShowcaseSection title="Slots, description & chevron">
      <List variant="card" className="w-full max-w-md">
        <ListItem
          left={
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary-subtle text-primary">
              <Dumbbell className="h-5 w-5" />
            </span>
          }
          right={<Badge variant="primary">Chest</Badge>}
          description="3 sets · 70 kg"
        >
          Bench Press
        </ListItem>
        <ListItem
          interactive
          chevron
          tabIndex={0}
          role="button"
          left={<Bell className="h-5 w-5" />}
          description="Daily at 07:30"
        >
          Reminders
        </ListItem>
        <ListItem right={<span className="tabular-nums">Day 12</span>}>Current day</ListItem>
      </List>
    </ShowcaseSection>
  );
}
