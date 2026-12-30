import { Grid, Heading, Link, Stack, Text } from "@primer/react-brand";
import { DeviceMobileIcon, LocationIcon, MailIcon, ShareIcon } from "@primer/octicons-react";
import { content } from "@/content/site";
import instagram from "@/public/instagram.svg";
import { Block, Intro, tel, useNarrow } from "./shared";

const { business, contact, footer } = content;

function SocialLinks() {
  return (
    <Stack direction={{ narrow: "horizontal", regular: "horizontal", wide: "horizontal" }} padding="none" gap="normal">
      {/* Octicons has no Instagram mark, so it is an image of our own. */}
      <a href={business.instagram} rel="noopener" aria-label={footer.instagram}>
        <img src={instagram.src} alt="" width={24} height={24} />
      </a>
      <a href={`mailto:${business.email}`} aria-label={business.email}>
        <MailIcon size={24} fill="#c2405a" />
      </a>
    </Stack>
  );
}

export function ContactSection() {
  const narrow = useNarrow();
  const channels = [
    { title: contact.phoneTitle, value: business.phoneLabel, href: tel, icon: DeviceMobileIcon },
    { title: contact.areaTitle, value: business.area, icon: LocationIcon },
    { title: contact.socialTitle, value: footer.instagram, href: business.instagram, icon: ShareIcon },
  ];
  return (
    <Block id="contact">
      <Intro id="contact-title" title={contact.title} text={contact.text} />
      {/* New contact channels (form, email) get their own column here. */}
      {channels.map(({ title, value, href, icon: Icon }) => {
        const heading = <Heading as="h3" size="subhead-large">{title}</Heading>;
        const detail =
          href === business.instagram ? (
            <SocialLinks />
          ) : href ? (
            <Link href={href} arrowDirection="none">{value}</Link>
          ) : (
            <Text as="p" size="200" weight="medium">{value}</Text>
          );
        return (
          <Grid.Column key={title} span={{ xsmall: 12, medium: 4 }}>
            {narrow ? (
              // Phones: icon and title share a line, centered over the detail.
              <Stack padding="condensed" gap="condensed" alignItems="center">
                <Stack direction={{ narrow: "horizontal" }} alignItems="center" justifyContent="center" padding="none" gap="condensed">
                  <Icon size={24} fill="#c2405a" />
                  {heading}
                </Stack>
                {detail}
              </Stack>
            ) : (
              <Stack direction="horizontal" alignItems="flex-start" padding="none" gap="normal">
                <Icon size={24} fill="#c2405a" />
                <Stack padding="none" gap="condensed" alignItems="flex-start">
                  {heading}
                  {detail}
                </Stack>
              </Stack>
            )}
          </Grid.Column>
        );
      })}
    </Block>
  );
}
