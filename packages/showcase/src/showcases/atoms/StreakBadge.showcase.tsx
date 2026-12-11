import { StreakBadge } from '@albin/ui';
import { ShowcaseSection } from '../../components/ShowcaseSection';
import { PropRow } from '../../components/PropRow';

export const meta = { name: 'StreakBadge', category: 'atoms', order: 12.6 } as const;

export default function Demo() {
  return (
    <ShowcaseSection title="Sizes & inactive">
      <PropRow label="sm">
        <StreakBadge count={4} size="sm" />
      </PropRow>
      <PropRow label="md">
        <StreakBadge count={12} />
      </PropRow>
      <PropRow label="lg">
        <StreakBadge count={30} size="lg" unit="days in a row" />
      </PropRow>
      <PropRow label="inactive">
        <StreakBadge count={12} inactive unit="do today's set to keep it" />
      </PropRow>
    </ShowcaseSection>
  );
}
