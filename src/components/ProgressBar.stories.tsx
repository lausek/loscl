import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { ProgressBar } from "./ProgressBar";

const meta = preview.meta({ title: "ProgressBar", component: ProgressBar });

export const All = meta.story({
  name: "ProgressBar",
  render: () => (
    <div style={{ display: "grid", gap: "24px" }}>
      <ProgressBar label="Started" value={0} />
      <ProgressBar label="Under way" value={0.6} />
      <ProgressBar label="Beyond the end" value={1.2} />
      <ProgressBar label="End unknown" />
    </div>
  ),
  play: async ({ canvas }) => {
    const bar = (name: string) => canvas.getByRole("progressbar", { name });
    await expect(bar("Under way")).toHaveAttribute("aria-valuenow", "60");
    await expect(bar("Beyond the end")).toHaveAttribute("aria-valuenow", "100");
    await expect(bar("End unknown")).not.toHaveAttribute("aria-valuenow");
  },
});
