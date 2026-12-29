import { Grid, Heading, Link, Stack, Text } from "@primer/react-brand";
import { DeviceMobileIcon, LocationIcon, ShareIcon } from "@primer/octicons-react";
import { content } from "@/content/site";
import instagram from "@/public/instagram.svg";
import { Block, Intro, tel } from "./shared";

const { business, contact, footer } = content;

// Octicons has no Instagram mark, so it is an image of our own.
function InstagramLink() {
  return (
    <a href={business.instagram} rel="noopener" aria-label={footer.instagram}>
      <img src={instagram.src} alt="" width={24} height={24} />
    </a>
  );
}

export function ContactSection() {
  const channels = [
    { title: contact.phoneTitle, value: business.phoneLabel, href: tel, icon: DeviceMobileIcon },
    { title: contact.areaTitle, value: business.area, icon: LocationIcon },
    { title: contact.socialTitle, value: footer.instagram, href: business.instagram, icon: ShareIcon },
  ];
  return (
    <Block id="contact">
      <Intro id="contact-title" title={contact.title} text={contact.text} />
      {/* New contact channels (form, email) get their own column here. */}
      {channels.map(({ title, value, href, icon: Icon }) => (
        <Grid.Column key={title} span={{ xsmall: 12, medium: 4 }}>
          <Stack direction="horizontal" alignItems="flex-start" padding="none" gap="normal">
            <Icon size={24} fill="#c2405a" />
            <Stack padding="none" gap="condensed" alignItems="flex-start">
              <Heading as="h3" size="subhead-large">{title}</Heading>
              {href === business.instagram ? (
                <InstagramLink />
              ) : href ? (
                <Link href={href} arrowDirection="none">{value}</Link>
              ) : (
                <Text as="p" size="200" weight="medium">{value}</Text>
              )}
            </Stack>
          </Stack>
        </Grid.Column>
      ))}
    </Block>
  );
}
