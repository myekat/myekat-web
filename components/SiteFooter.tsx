import { Label, Stack, Text } from "@primer/react-brand";
import { content } from "@/content/site";
import { Block, deepPink, Row, useNarrow } from "./shared";

const { business, footer, hero } = content;

export function SiteFooter() {
  const align = useNarrow() ? "center" : "start";
  return (
    <footer>
      <Block backgroundColor={deepPink} paddingBlockStart="condensed" paddingBlockEnd="condensed">
        <Row>
          <Stack
            direction={{ narrow: "vertical", regular: "horizontal", wide: "horizontal" }}
            justifyContent="space-between"
            alignItems="center"
            padding="none"
          >
            <Stack padding="none" gap="none" alignItems={{ narrow: "center", regular: "flex-start", wide: "flex-start" }}>
              <Text as="p" size="200" weight="semibold" align={align}>{hero.tagline}</Text>
              <Text as="p" size="200" align={align}>{business.name} · {business.area}</Text>
            </Stack>
            {/* Label carries the purple: Text has no color prop. */}
            <Stack padding="none" gap={4} alignItems={{ narrow: "center", regular: "flex-end", wide: "flex-end" }}>
              <Label color="red" size="small">v{process.env.NEXT_PUBLIC_VERSION}</Label>
              <Label color="purple" size="small">{footer.poweredBy} {footer.poweredName}</Label>
            </Stack>
          </Stack>
        </Row>
      </Block>
    </footer>
  );
}
