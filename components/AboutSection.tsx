import { Grid, SectionIntro, Stack, Text, useWindowSize } from "@primer/react-brand";
import { HeartFillIcon, ShieldCheckIcon, SunIcon } from "@primer/octicons-react";
import { content } from "@/content/site";
import heart from "@/public/heart.svg";
import { Block, useNarrow } from "./shared";

const { about } = content;

// In the order of about.values
const valueIcons = [HeartFillIcon, ShieldCheckIcon, SunIcon];

export function AboutSection() {
  const { isMedium } = useWindowSize();
  const align = useNarrow() ? "center" : "start";
  return (
    <Block id="about">
      <Grid.Column span={12}>
        <Stack
          direction={{ narrow: "vertical", regular: "horizontal", wide: "horizontal" }}
          alignItems={{ narrow: "center", regular: "center", wide: "center" }}
          justifyContent="space-between"
          gap="spacious"
          padding="none"
        >
          <Stack padding="none" gap="normal">
            <SectionIntro fullWidth align={align}>
              <SectionIntro.Heading as="h2">{about.title}</SectionIntro.Heading>
            </SectionIntro>
            <Stack
              direction={{ narrow: "vertical", regular: "horizontal", wide: "horizontal" }}
              padding="none"
              gap={{ narrow: "condensed", regular: "spacious", wide: "spacious" }}
              flexWrap="wrap"
              alignItems={{ narrow: "center", regular: "flex-start", wide: "flex-start" }}
            >
              {about.values.map((value, index) => {
                const Icon = valueIcons[index] ?? HeartFillIcon;
                return (
                  <Stack key={value} direction="horizontal" alignItems="center" padding="none" gap="condensed">
                    <Icon size={24} fill="#c2405a" />
                    <Text size="200" weight="semibold">{value}</Text>
                  </Stack>
                );
              })}
            </Stack>
            <Text as="p" size="200" align={align}>{about.lead}</Text>
            <Text as="p" size="200" align={align}>{about.quote}</Text>
          </Stack>
          {/* The heart hugs the outer edge: right beside the text, centered below it on phones. The 310px box sets the line breaks. */}
          <img src={isMedium ? `${heart.src}#right` : heart.src} alt="" width={isMedium ? 310 : 200} height={isMedium ? 297 : 191} />
        </Stack>
      </Grid.Column>
    </Block>
  );
}
