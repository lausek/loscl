import { createSignal } from "solid-js";
import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { Breadcrumbs } from "./Breadcrumbs";
import { SectionTitle } from "./Section";

const meta = preview.meta({ title: "Breadcrumbs" });

const toItems = (path: string) => {
  const names = path.split("/");
  return names.map((label, i) => ({ label, value: names.slice(0, i + 1).join("/") }));
};

function Path(props: { label: string; start: string }) {
  const [path, setPath] = createSignal(props.start);
  return <Breadcrumbs label={props.label} items={toItems(path())} onPick={setPath} />;
}

export const All = meta.story({
  name: "Breadcrumbs",
  render: () => (
    <div style={{ display: "grid", "grid-template-columns": "minmax(0, 1fr)", gap: "24px" }}>
      <section>
        <SectionTitle>Short</SectionTitle>
        <Path label="Folder" start="Internal storage/Download/Invoices" />
      </section>
      <section style={{ width: "240px" }}>
        <SectionTitle>Too long for its line</SectionTitle>
        <Path label="Deep folder" start="Internal storage/Pictures/Holidays/Norway/Day 3" />
      </section>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const deep = canvas.getByRole("navigation", { name: "Deep folder" });
    await expect(deep.scrollLeft).toBeGreaterThan(0);

    await expect(canvas.getByText("Invoices")).toHaveAttribute("aria-current", "location");
    await userEvent.click(canvas.getByRole("button", { name: "Download" }));
    await expect(canvas.queryByText("Invoices")).toBeNull();
    await expect(canvas.getByText("Download")).toHaveAttribute("aria-current", "location");
    await expect(canvas.getByText("Download")).toHaveFocus();

    canvas.getByRole("button", { name: "Holidays" }).focus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByText("Holidays")).toHaveAttribute("aria-current", "location");
    await expect(canvas.getByText("Holidays")).toHaveFocus();
  },
});
