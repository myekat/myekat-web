import { Grid, Section, SectionIntro, Text, useWindowSize } from "@primer/react-brand";
import type { ComponentProps, ReactNode } from "react";
import { content } from "@/content/site";

export const tel = `tel:${content.business.phone}`;

// Logo tints, passed to the backgroundColor prop of Primer Brand components.
export const pink = "#fdeef0";
export const deepPink = "#fbdce1";

/** Phones center the hero, section headings and the footer. False until mounted, so the static page starts as the desktop one. */
export const useNarrow = () => useWindowSize().isMedium === false;

export function Intro({ id, title, text }: { id: string; title: string; text?: string }) {
  const align = useNarrow() ? "center" : "start";
  return (
    <Grid.Column span={12}>
      <SectionIntro fullWidth align={align}>
        <SectionIntro.Heading as="h2" id={id}>{title}</SectionIntro.Heading>
      </SectionIntro>
      {/* Outside SectionIntro, whose description is narrow and wraps short sentences. */}
      {text && <Text as="p" size="200" variant="muted" align={align}>{text}</Text>}
    </Grid.Column>
  );
}

const space = { narrow: "condensed", regular: "condensed", wide: "condensed" } as const;

type BlockProps = { children: ReactNode } & Omit<ComponentProps<typeof Section>, "children">;

/** One grid per section, so every section starts on the same left edge. */
export function Block({ children, backgroundColor = pink, ...rest }: BlockProps) {
  return (
    <Section backgroundColor={backgroundColor} paddingBlockStart={space} paddingBlockEnd={space} {...rest}>
      <Grid>{children}</Grid>
    </Section>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return <Grid.Column span={12}>{children}</Grid.Column>;
}
