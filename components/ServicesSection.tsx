import { Grid, Heading, Stack, Text } from "@primer/react-brand";
import { AccessibilityIcon, HeartIcon, PeopleIcon, PlusCircleIcon, SparkleIcon } from "@primer/octicons-react";
import { content } from "@/content/site";
import { Block, Intro, Row } from "./shared";

const { services } = content;

// Names accepted in services.items[].icon
const icons: Record<string, typeof HeartIcon> = {
  heart: HeartIcon,
  medical: PlusCircleIcon,
  hygiene: SparkleIcon,
  people: PeopleIcon,
  accessibility: AccessibilityIcon,
};

export function ServicesSection() {
  return (
    <Block id="services">
      <Intro id="services-title" title={services.title} />
      {services.items.map((service) => {
        const Icon = icons[service.icon] ?? HeartIcon;
        return (
          <Grid.Column key={service.title} span={{ xsmall: 12, medium: 6, large: 4 }}>
            <Stack direction="horizontal" alignItems="flex-start" padding="none" gap="normal">
              <Icon size={24} fill="#c2405a" />
              <Stack padding="none" gap="condensed">
                <Heading as="h3" size="subhead-large">{service.title}</Heading>
                <Text as="p" size="200" variant="muted">{service.text}</Text>
              </Stack>
            </Stack>
          </Grid.Column>
        );
      })}
      {services.subsidized.show && (
        <Row><Text as="p" size="200" weight="semibold">{services.subsidized.text}</Text></Row>
      )}
    </Block>
  );
}
