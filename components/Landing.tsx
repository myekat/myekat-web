"use client";

import { Details, Button, Heading, Link, LinkButton, PageLayout, Stack, Text } from "@primer/react";
import { AccessibilityIcon, DeviceMobileIcon, HeartIcon, PeopleIcon, PlusCircleIcon, SparkleIcon } from "@primer/octicons-react";
import { content } from "@/content/site";

const { business, hero, services, about, faq, closing, footer } = content;

// Names accepted in services.items[].icon
const icons: Record<string, typeof HeartIcon> = {
  heart: HeartIcon,
  medical: PlusCircleIcon,
  hygiene: SparkleIcon,
  people: PeopleIcon,
  accessibility: AccessibilityIcon,
};
const tel = `tel:${business.phone}`;

export function Landing() {
  return (
    <PageLayout containerWidth="medium">
      <PageLayout.Header divider="line">
        <Stack direction="horizontal" justify="space-between" align="center" wrap="wrap">
          <Text weight="semibold">{business.name}</Text>
          <LinkButton href={tel} leadingVisual={DeviceMobileIcon}>{business.phoneLabel}</LinkButton>
        </Stack>
      </PageLayout.Header>

      <PageLayout.Content>
        <Stack gap="spacious">
          <Stack align="start" paddingBlock="spacious">
            <Text size="large">{hero.tagline}</Text>
            <Heading as="h1" variant="large">{hero.title}</Heading>
            <Text as="p" size="large">{hero.text}</Text>
            <LinkButton href={tel} variant="primary" size="large">{hero.cta} {business.phoneLabel}</LinkButton>
          </Stack>

          <Stack as="section" aria-labelledby="services">
            <Heading as="h2" id="services" variant="medium">{services.title}</Heading>
            {services.items.map((service) => {
              const Icon = icons[service.icon] ?? HeartIcon;
              return (
                <Stack key={service.title} direction="horizontal">
                  <Stack.Item><Icon size={24} /></Stack.Item>
                  <Stack gap="none">
                    <Heading as="h3" variant="small">{service.title}</Heading>
                    <Text>{service.text}</Text>
                  </Stack>
                </Stack>
              );
            })}
            {services.subsidized.show && <Text weight="semibold">{services.subsidized.text}</Text>}
          </Stack>

          <Stack as="section" aria-labelledby="about">
            <Heading as="h2" id="about" variant="medium">{about.title}</Heading>
            {about.paragraphs.map((paragraph) => (
              <Text as="p" size="large" key={paragraph}>{paragraph}</Text>
            ))}
          </Stack>

          <Stack as="section" aria-labelledby="faq" align="start">
            <Heading as="h2" id="faq" variant="medium">{faq.title}</Heading>
            {faq.items.map((item) => (
              <Details key={item.question}>
                <Button as="summary">{item.question}</Button>
                <Text as="p">{item.answer}</Text>
              </Details>
            ))}
          </Stack>

          <Stack as="section" align="start">
            <Heading as="h2" variant="medium">{closing.title}</Heading>
            <LinkButton href={tel} variant="primary" size="large">{hero.cta} {business.phoneLabel}</LinkButton>
          </Stack>
        </Stack>
      </PageLayout.Content>

      <PageLayout.Footer divider="line">
        <Stack direction="horizontal" wrap="wrap">
          <Text>{business.name} · {business.area}</Text>
          <Link href={business.instagram} rel="noopener" inline>{footer.instagram}</Link>
        </Stack>
      </PageLayout.Footer>
    </PageLayout>
  );
}
