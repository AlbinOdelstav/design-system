import { useState } from 'react';
import { Button, Confetti } from '@albin/ui';
import { ShowcaseSection } from '../../components/ShowcaseSection';

export const meta = { name: 'Confetti', category: 'atoms', order: 32 } as const;

export default function Demo() {
  const [active, setActive] = useState(false);
  return (
    <ShowcaseSection
      title="Celebration burst"
      description="Renders nothing when prefers-reduced-motion is set; pair it with a toast or text."
    >
      <Button variant="accent" onClick={() => setActive(true)} disabled={active}>
        Complete today
      </Button>
      <Confetti active={active} onComplete={() => setActive(false)} />
    </ShowcaseSection>
  );
}
