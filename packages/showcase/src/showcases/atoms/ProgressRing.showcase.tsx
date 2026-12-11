import { useState } from 'react';
import { Button, Card, ProgressRing } from '@albin/ui';
import { ShowcaseSection } from '../../components/ShowcaseSection';
import { PropRow } from '../../components/PropRow';

export const meta = { name: 'ProgressRing', category: 'atoms', order: 28 } as const;

export default function Demo() {
  const [reps, setReps] = useState(18);
  const goal = 30;
  return (
    <div className="flex flex-col gap-8">
      <ShowcaseSection title="Sizes with center slot">
        <PropRow label="sm">
          <ProgressRing value={40} size="sm" label="40%" />
        </PropRow>
        <PropRow label="md">
          <ProgressRing value={66} size="md" label="66%">
            <span className="text-label font-bold tabular-nums">66%</span>
          </ProgressRing>
        </PropRow>
        <PropRow label="lg">
          <ProgressRing value={90} size="lg" label="90%">
            <span className="text-h4 font-bold tabular-nums">90%</span>
          </ProgressRing>
        </PropRow>
      </ShowcaseSection>

      <ShowcaseSection title="Tones & complete (gradient + glow)">
        <PropRow label="primary">
          <ProgressRing value={60} size="lg" label="60%" />
        </PropRow>
        <PropRow label="accent">
          <ProgressRing value={60} size="lg" tone="accent" label="60%" />
        </PropRow>
        <PropRow label="complete">
          <ProgressRing value={100} size="lg" label="Done">
            <span className="text-label font-bold text-success">Done</span>
          </ProgressRing>
        </PropRow>
      </ShowcaseSection>

      <ShowcaseSection title="Hero (2xl), animated fill">
        <div className="flex flex-wrap items-center gap-6">
          <ProgressRing value={reps} max={goal} size="2xl" label={`${reps} of ${goal} push-ups`}>
            <span className="font-display text-display font-extrabold text-text numeric">{reps}</span>
            <span className="text-label font-medium text-text-muted">of {goal} reps</span>
          </ProgressRing>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setReps((r) => Math.max(0, r - 5))}>
              −5
            </Button>
            <Button onClick={() => setReps((r) => Math.min(goal, r + 5))}>+5</Button>
          </div>
        </div>
        <Card variant="brand" className="flex items-center gap-5 p-6">
          <ProgressRing value={22} max={30} size="xl" trackClassName="stroke-white/20" tone="accent" label="22 of 30">
            <span className="text-h2 font-bold numeric">22</span>
          </ProgressRing>
          <div>
            <p className="text-label font-medium opacity-90">Today · Day 12</p>
            <p className="text-h3 font-bold">8 reps to go</p>
          </div>
        </Card>
      </ShowcaseSection>
    </div>
  );
}
