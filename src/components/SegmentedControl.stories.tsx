import { createSignal } from "solid-js";
import { expect, within } from "storybook/test";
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

const SPANS = [
  { value: 3, label: "3M", description: "3 months" },
  { value: 12, label: "1Y", description: "1 year" },
];

const CADENCES = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

export const All = meta.story({
  name: "SegmentedControl",
  render: () => {
    const [value, setValue] = createSignal<(typeof OPTIONS)[number]["value"]>("system");
    const [span, setSpan] = createSignal(12);
    const [cadence, setCadence] = createSignal<string>();
    return (
      <div style={{ display: "grid", gap: "16px", "justify-items": "start" }}>
        <SegmentedControl
          label="Appearance"
          options={OPTIONS}
          value={value()}
          onChange={setValue}
        />
        <SegmentedControl
          label="Timespan"
          size="compact"
          options={SPANS}
          value={span()}
          onChange={setSpan}
        />
        <div style={{ width: "100%" }}>
          <SegmentedControl
            label="How often"
            size="fill"
            options={CADENCES}
            value={cadence()}
            onChange={setCadence}
          />
        </div>
      </div>
    );
  },
  play: async ({ canvas: page, userEvent }) => {
    const canvas = within(page.getByRole("group", { name: "Appearance" }));
    await userEvent.click(canvas.getByRole("button", { name: "Dark" }));
    await expect(canvas.getByRole("button", { pressed: true })).toHaveTextContent("Dark");
    await expect(canvas.getAllByRole("button", { pressed: false })).toHaveLength(2);

    const months = page.getByRole("button", { name: "3M" });
    await userEvent.click(months);
    await expect(months).toHaveAttribute("aria-pressed", "true");
    await expect(months).toHaveAccessibleDescription("3 months");

    const cadences = page.getByRole("group", { name: "How often" });
    await expect(within(cadences).queryByRole("button", { pressed: true })).toBeNull();
    await expect(cadences.offsetWidth).toBe(cadences.parentElement?.offsetWidth);
  },
});
