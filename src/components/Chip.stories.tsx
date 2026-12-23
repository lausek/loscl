import preview from "../../.storybook/preview";
import { Chip } from "./Chip";

const meta = preview.meta({ title: "Chip", component: Chip });

export const All = meta.story({
  name: "Chip",
  render: () => (
    <div style={{ display: "grid", gap: "12px", "justify-items": "start" }}>
      <Chip>Solid</Chip>
      <Chip variant="outlined">Outlined</Chip>
      <Chip variant="quiet">Quiet</Chip>
    </div>
  ),
});
