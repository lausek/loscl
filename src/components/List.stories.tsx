import { createSignal, For, Show } from "solid-js";
import { expect, fn } from "storybook/test";
import preview from "../../.storybook/preview";
import { Avatar, SelectionMark } from "./Avatar";
import { IconButton } from "./Button";
import { Chip } from "./Chip";
import { EditIcon, PlusIcon } from "./Icons";
import { List, ListRow } from "./List";
import { SectionTitle } from "./Section";

const onPointerDown = fn();

const meta = preview.meta({ title: "List", component: ListRow });

function Movements() {
  return (
    <List label="Movements">
      <ListRow
        leading={<Avatar color="var(--series-2)">🛒</Avatar>}
        title="Supermarket"
        subtitle={<Chip>Groceries</Chip>}
        trailing="-23,45 €"
      />
      <ListRow
        leading={<Avatar color="var(--series-1)">🏠</Avatar>}
        title="Rent for the apartment with a name too long for its row on a phone"
        subtitle={<Chip>Fixed costs › Housing</Chip>}
        trailing="-890,00 €"
      />
      <ListRow
        leading={<Avatar>?</Avatar>}
        title="Unknown merchant"
        subtitle={<Chip variant="outlined">Untagged</Chip>}
        trailing="-12,00 €"
      />
    </List>
  );
}

function Selecting() {
  const [selected, setSelected] = createSignal<readonly string[]>(["Train ticket"]);
  const toggle = (name: string) =>
    setSelected((names) =>
      names.includes(name) ? names.filter((n) => n !== name) : [...names, name],
    );
  return (
    <List>
      <For each={["Bakery", "Train ticket", "Fuel"]}>
        {(name) => (
          <ListRow
            leading={<SelectionMark selected={selected().includes(name)} />}
            title={name}
            selected={selected().includes(name)}
            onClick={() => toggle(name)}
            buttonProps={{ onPointerDown }}
          />
        )}
      </For>
    </List>
  );
}

function Expanding() {
  const [open, setOpen] = createSignal(false);
  return (
    <List>
      <ListRow
        leading={<Avatar color="var(--series-1)">🏠</Avatar>}
        title="Fixed costs"
        subtitle="Spending · 2 tags"
        expanded={open()}
        onClick={() => setOpen(!open())}
        actions={
          <>
            <IconButton label="Edit Fixed costs">
              <EditIcon />
            </IconButton>
            <IconButton label="Add a tag below Fixed costs">
              <PlusIcon />
            </IconButton>
          </>
        }
      />
      <Show when={open()}>
        <ListRow title="Housing" trailing="12" />
        <ListRow title="Insurance" trailing="4" />
      </Show>
    </List>
  );
}

export const All = meta.story({
  name: "List",
  render: () => (
    <div style={{ display: "grid", "grid-template-columns": "minmax(0, 1fr)", gap: "24px" }}>
      <section>
        <SectionTitle>Plain</SectionTitle>
        <Movements />
      </section>
      <section>
        <SectionTitle>Selecting</SectionTitle>
        <Selecting />
      </section>
      <section>
        <SectionTitle>Expanding, with actions</SectionTitle>
        <Expanding />
      </section>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    onPointerDown.mockClear();
    const fuel = canvas.getByRole("button", { name: "Fuel" });
    await expect(fuel).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(fuel);
    await expect(fuel).toHaveAttribute("aria-pressed", "true");
    await expect(onPointerDown).toHaveBeenCalledOnce();

    const fixedCosts = canvas.getByRole("button", { expanded: false });
    await userEvent.click(fixedCosts);
    await expect(fixedCosts).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText("Housing")).toBeVisible();
  },
});
