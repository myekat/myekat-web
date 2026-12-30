import { Button, Link, Stack, Text, useWindowSize } from "@primer/react-brand";
import { content } from "@/content/site";
import logo from "@/public/logo.svg";
import { Block, Row, tel, useNarrow } from "./shared";

const { business, hero, nav } = content;

export function SiteHeader() {
  // There is no room for the links on a phone, and without CSS they can only be left out.
  const { isLarge, isXLarge, isXXLarge } = useWindowSize();
  const isWide = isLarge || isXLarge || isXXLarge;
  // The medium button wraps onto two lines on narrow phones.
  const buttonSize = useNarrow() ? "small" : "medium";

  return (
    <header id="site-header">
      <Block paddingBlockStart="none" paddingBlockEnd="none">
        <Row>
          <Stack direction="horizontal" alignItems="center" justifyContent="space-between" padding="none">
            <Stack direction="horizontal" alignItems="center" padding="none">
              <img src={logo.src} alt="" width={88} height={74} />
              <Text size="200" weight="semibold">{business.shortName}</Text>
            </Stack>
            {isWide ? (
              <nav aria-label={nav.label}>
                <Stack direction="horizontal" gap="spacious" padding="none">
                  {nav.items.map(({ id, label }) => (
                    <Link key={id} href={`#${id}`} arrowDirection="none">{label}</Link>
                  ))}
                </Stack>
              </nav>
            ) : <></>}
            <Button as="a" href={tel} variant="primary" size={buttonSize} hasArrow={false}>{hero.cta}</Button>
          </Stack>
        </Row>
      </Block>
    </header>
  );
}
