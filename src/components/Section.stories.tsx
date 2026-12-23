import preview from "../../.storybook/preview";
import { Card } from "./Card";
import { List, ListRow } from "./List";
import { Section, SectionTitle } from "./Section";

const meta = preview.meta({ title: "Section", component: Section });

export const All = meta.story({
  name: "Section",
  render: () => (
    <div style={{ display: "grid", gap: "24px" }}>
      <Section
        title="Average per month"
        subtitle="Your spending over the last 12 months, split by tag."
      >
        <List>
          <ListRow title="Fixed costs" trailing="1.339 €" />
          <ListRow title="Daily life" trailing="527 €" />
        </List>
      </Section>
      <Section title="Without a subtitle">
        <Card>Any content.</Card>
      </Section>
      <section>
        <SectionTitle>Only a quiet SectionTitle</SectionTitle>
        <Card>Any content.</Card>
      </section>
    </div>
  ),
});
