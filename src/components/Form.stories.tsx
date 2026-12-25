import { createSignal } from "solid-js";
import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { Checkbox, Field, Select, TextInput } from "./Form";
import { SearchIcon } from "./Icons";

const meta = preview.meta({ title: "Form", component: Field });

export const All = meta.story({
  name: "Form",
  render: () => {
    const [learn, setLearn] = createSignal(true);
    const [notify, setNotify] = createSignal(false);
    return (
      <div style={{ display: "grid", gap: "16px" }}>
        <Field label="Name">
          <TextInput placeholder="e.g. Groceries" />
        </Field>
        <TextInput
          type="search"
          leading={<SearchIcon />}
          placeholder="Search"
          aria-label="Search tags"
        />
        <Field label="Counts as" subtitle="Only spending shows on the timeline.">
          <Select>
            <option>Spending</option>
            <option>Income</option>
            <option>Savings</option>
          </Select>
        </Field>
        <Field label="PIN" subtitle="Stays on this device." error="The PIN is needed.">
          <TextInput type="password" autocomplete="off" />
        </Field>
        <Checkbox
          checked={learn()}
          onChange={setLearn}
          subtitle="Its future movements get the same tag."
        >
          Always tag this merchant
        </Checkbox>
        <Checkbox checked={notify()} onChange={setNotify}>
          Notify me
        </Checkbox>
        <Checkbox checked disabled onChange={() => {}}>
          Disabled
        </Checkbox>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Name" });
    await userEvent.type(input, "Travel");
    await expect(input).toHaveValue("Travel");

    const search = canvas.getByRole("searchbox", { name: "Search tags" });
    await userEvent.type(search, "food");
    await expect(search).toHaveValue("food");

    await expect(canvas.getByRole("combobox", { name: "Counts as" })).toHaveAccessibleDescription(
      "Only spending shows on the timeline.",
    );
    const pin = canvas.getByLabelText("PIN");
    await expect(pin).toHaveAccessibleDescription("Stays on this device. The PIN is needed.");
    await expect(pin).toBeInvalid();

    const box = canvas.getByRole("checkbox", { name: "Always tag this merchant" });
    await expect(box).toHaveAccessibleDescription("Its future movements get the same tag.");
    await userEvent.click(canvas.getByText("Its future movements get the same tag."));
    await expect(box).not.toBeChecked();
    await userEvent.click(box);
    await expect(box).toBeChecked();
  },
});
