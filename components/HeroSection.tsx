import { Button, Grid, Heading, Stack, Text } from "@primer/react-brand";
import { content } from "@/content/site";
import house from "@/public/house.svg";
import { Block, tel, useNarrow } from "./shared";

const { hero } = content;

// Built from Grid rather than Hero, whose vertical padding cannot be reduced.
export function HeroSection() {
  const align = useNarrow() ? "center" : "start";
  return (
    <Block paddingBlockStart="normal" paddingBlockEnd="normal">
      <Grid.Column span={12}>
        <Stack
          direction={{ narrow: "vertical", regular: "horizontal", wide: "horizontal" }}
          alignItems={{ narrow: "center", regular: "center", wide: "center" }}
          justifyContent="space-between"
          gap="spacious"
          padding="none"
        >
          <Stack padding="none" gap="normal" alignItems={{ narrow: "center", regular: "flex-start", wide: "flex-start" }}>
            <Heading as="h1" size="1">{hero.title}</Heading>
            <Text as="p" size="200" align={align}>{hero.text}</Text>
            <Stack direction="horizontal" padding="none" flexWrap="wrap" justifyContent={{ narrow: "center", regular: "flex-start", wide: "flex-start" }}>
              <Button as="a" href={tel} variant="primary" hasArrow={false}>{hero.cta}</Button>
              <Button as="a" href="#services" variant="secondary" hasArrow={false}>{hero.secondary}</Button>
            </Stack>
          </Stack>
          <img src={house.src} alt="" width={260} height={234} />
        </Stack>
      </Grid.Column>
    </Block>
  );
}
