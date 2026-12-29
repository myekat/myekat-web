"use client";

import { Button, CTABanner, FAQ, Grid, Hero, InlineLink, Pillar, Section, SectionIntro, Stack, Text } from "@primer/react-brand";
import { AccessibilityIcon, HeartIcon, PeopleIcon, PlusCircleIcon, SparkleIcon } from "@primer/octicons-react";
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
const call = `${hero.cta} ${business.phoneLabel}`;

export function Landing() {
  return (
    <>
      <header>
        <Stack direction="horizontal" justifyContent="space-between" alignItems="center" flexWrap="wrap">
          <Text weight="semibold">{business.name}</Text>
          <Button as="a" href={tel} variant="secondary" hasArrow={false}>{business.phoneLabel}</Button>
        </Stack>
      </header>

      <main>
        <Hero align="center">
          <Hero.Eyebrow>
            <Text>{hero.tagline}</Text>
          </Hero.Eyebrow>
          <Hero.Heading>{hero.title}</Hero.Heading>
          <Hero.Description>{hero.text}</Hero.Description>
          <Hero.PrimaryAction href={tel}>{call}</Hero.PrimaryAction>
        </Hero>

        <Section backgroundColor="subtle">
          <SectionIntro align="center">
            <SectionIntro.Heading>{services.title}</SectionIntro.Heading>
            {services.subsidized.show && <SectionIntro.Description>{services.subsidized.text}</SectionIntro.Description>}
          </SectionIntro>
          <Grid>
            {services.items.map((service) => {
              const Icon = icons[service.icon] ?? HeartIcon;
              return (
                <Grid.Column key={service.title} span={{ xsmall: 12, medium: 6, large: 4 }}>
                  <Pillar>
                    <Pillar.Icon icon={<Icon />} />
                    <Pillar.Heading>{service.title}</Pillar.Heading>
                    <Pillar.Description>{service.text}</Pillar.Description>
                  </Pillar>
                </Grid.Column>
              );
            })}
          </Grid>
        </Section>

        <Section>
          <SectionIntro align="center">
            <SectionIntro.Heading>{about.title}</SectionIntro.Heading>
            {about.paragraphs.map((paragraph) => (
              <SectionIntro.Description key={paragraph}>{paragraph}</SectionIntro.Description>
            ))}
          </SectionIntro>
        </Section>

        <Section backgroundColor="subtle">
          <Stack padding="normal">
            <FAQ>
              <FAQ.Heading>{faq.title}</FAQ.Heading>
              {faq.items.map((item) => (
                <FAQ.Item key={item.question}>
                  <FAQ.Question>{item.question}</FAQ.Question>
                  <FAQ.Answer>
                    <p>{item.answer}</p>
                  </FAQ.Answer>
                </FAQ.Item>
              ))}
            </FAQ>
          </Stack>
        </Section>

        <Section>
          <CTABanner align="center">
            <CTABanner.Heading>{closing.title}</CTABanner.Heading>
            <CTABanner.ButtonGroup>
              <Button as="a" href={tel}>{call}</Button>
            </CTABanner.ButtonGroup>
          </CTABanner>
        </Section>
      </main>

      <footer>
        <Stack direction="horizontal" justifyContent="center" flexWrap="wrap">
          <Text>{business.name} · {business.area}</Text>
          <Text>
            <InlineLink href={business.instagram} rel="noopener">{footer.instagram}</InlineLink>
          </Text>
        </Stack>
      </footer>
    </>
  );
}
