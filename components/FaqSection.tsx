import { Accordion, Grid } from "@primer/react-brand";
import { content } from "@/content/site";
import { Block, Intro } from "./shared";

const { faq } = content;

export function FaqSection() {
  return (
    <Block id="faq">
      <Intro id="faq-title" title={faq.title} />
      {/* Accordion rather than FAQ: FAQ centers itself and its toggles are green. */}
      <Grid.Column span={12}>
        {faq.items.map((item) => (
          <Accordion key={item.question}>
            <Accordion.Heading as="h3" toggleColor="pink">{item.question}</Accordion.Heading>
            <Accordion.Content><p>{item.answer}</p></Accordion.Content>
          </Accordion>
        ))}
      </Grid.Column>
    </Block>
  );
}
