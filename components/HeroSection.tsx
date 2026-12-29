import { Button, Grid, Heading, Stack, Text } from "@primer/react-brand";
import { content } from "@/content/site";
import house from "@/public/house.svg";
import { Block, tel } from "./shared";

const { hero } = content;

// Built from Grid rather than Hero, whose vertical padding cannot be reduced.
export function HeroSection() {
  return (
    <Block paddingBlockStart="normal" paddingBlockEnd="normal">
      <Grid.Column span={12}>
        <Stack
          direction={{ narrow: "vertical", regular: "horizontal", wide: "horizontal" }}
          alignItems={{ narrow: "flex-start", regular: "center", wide: "center" }}
          justifyContent="space-between"
          gap="spacious"
          padding="none"
        >
          <Stack padding="none" gap="normal">
            <Heading as="h1" size="1">{hero.title}</Heading>
            <Text as="p" size="200">{hero.text}</Text>
            <Stack direction="horizontal" padding="none" flexWrap="wrap">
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
