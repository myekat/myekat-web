import { Label, Stack, Text } from "@primer/react-brand";
import { content } from "@/content/site";
import { Block, deepPink, Row } from "./shared";

const { business, footer, hero } = content;

export function SiteFooter() {
  return (
    <footer>
      <Block backgroundColor={deepPink} paddingBlockStart="condensed" paddingBlockEnd="condensed">
        <Row>
          <Stack direction="horizontal" justifyContent="space-between" alignItems="center" flexWrap="wrap" padding="none">
            <Stack padding="none" gap="none">
              <Text as="p" size="200" weight="semibold">{hero.tagline}</Text>
              <Text as="p" size="200">{business.name} · {business.area}</Text>
            </Stack>
            {/* Label carries the purple: Text has no color prop. */}
            <Stack padding="none" gap={4} alignItems="flex-end">
              <Label color="red" size="small">v{process.env.NEXT_PUBLIC_VERSION}</Label>
              <Label color="purple" size="small">{footer.poweredBy} {footer.poweredName}</Label>
            </Stack>
          </Stack>
        </Row>
      </Block>
    </footer>
  );
}
