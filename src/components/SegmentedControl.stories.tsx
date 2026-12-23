import { createSignal } from "solid-js";
import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { SegmentedControl } from "./SegmentedControl";

const meta = preview.meta({
  title: "SegmentedControl",
  component: SegmentedControl<string>,
});

const OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

export const All = meta.story({
  name: "SegmentedControl",
  render: () => {
    const [value, setValue] = createSignal<(typeof OPTIONS)[number]["value"]>("system");
    return (
      <SegmentedControl label="Appearance" options={OPTIONS} value={value()} onChange={setValue} />
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Dark" }));
    await expect(canvas.getByRole("button", { pressed: true })).toHaveTextContent("Dark");
    await expect(canvas.getAllByRole("button", { pressed: false })).toHaveLength(2);
  },
});
