import preview from "../../.storybook/preview";
import { Button } from "./Button";
import { Card, Hero } from "./Card";

const meta = preview.meta({ title: "Card", component: Card });

export const All = meta.story({
  name: "Card",
  render: () => (
    <div style={{ display: "grid", gap: "24px" }}>
      <Hero label="Average per month" value="1.842 €">
        22.104 € a year
      </Hero>
      <Card title="Reset">
        <p style={{ margin: "0 0 12px" }}>Deletes everything on this device and starts over.</p>
        <Button variant="danger">Reset all data</Button>
      </Card>
      <Card>A card without a title.</Card>
    </div>
  ),
});
