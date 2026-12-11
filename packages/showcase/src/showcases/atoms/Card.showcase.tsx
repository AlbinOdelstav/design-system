import { Button, Card, CardBody, CardFooter, CardHeader, Text } from '@albin/ui';
import { ShowcaseSection } from '../../components/ShowcaseSection';

export const meta = { name: 'Card', category: 'atoms', order: 11 } as const;

const VARIANTS = ['default', 'elevated', 'outline', 'tinted', 'sunken'] as const;

export default function Demo() {
  return (
    <div className="flex flex-col gap-8">
      <ShowcaseSection title="Variants">
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
          {VARIANTS.map((v) => (
            <Card key={v} variant={v} padded>
              <Text weight="semibold" className="text-inherit">
                {v}
              </Text>
              <Text size="sm" className="text-inherit opacity-80">
                variant=&quot;{v}&quot;
              </Text>
            </Card>
          ))}
          <Card variant="brand" padded>
            <Text weight="semibold" className="text-inherit">
              brand
            </Text>
            <Text size="sm" className="text-inherit">
              Hero / today card on the primary gradient.
            </Text>
          </Card>
        </div>
      </ShowcaseSection>
      <ShowcaseSection title="Composition & interactive">
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <span className="font-semibold text-text">Workout summary</span>
            </CardHeader>
            <CardBody>
              <Text tone="muted">Header, body and footer sections compose a card.</Text>
            </CardBody>
            <CardFooter>
              <Button size="sm">Action</Button>
            </CardFooter>
          </Card>
          <Card interactive padded>
            <Text weight="semibold">Interactive card</Text>
            <Text tone="muted" size="sm">
              Hover to see the lift and elevation change.
            </Text>
          </Card>
        </div>
      </ShowcaseSection>
    </div>
  );
}
