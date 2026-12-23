import { For } from "solid-js";
import preview from "../../.storybook/preview";
import * as icons from "./Icons";

const { Icon, ...all } = icons;

const meta = preview.meta({ title: "Icons", component: Icon });

export const All = meta.story({
  name: "Icons",
  render: () => (
    <>
      <div
        style={{
          display: "grid",
          "grid-template-columns": "repeat(auto-fill, minmax(120px, 1fr))",
          gap: "24px 8px",
        }}
      >
        <For each={Object.entries(all)}>
          {([name, Glyph]) => (
            <div style={{ display: "grid", "justify-items": "center", gap: "8px" }}>
              <Glyph size={24} />
              <span style={{ "font-size": "12px" }}>{name}</span>
            </div>
          )}
        </For>
      </div>
      <div style={{ display: "flex", gap: "16px", "margin-top": "32px" }}>
        <icons.ChevronIcon open />
        <icons.SyncIcon spinning />
        <icons.FilterIcon active />
        <icons.SortIcon active />
      </div>
    </>
  ),
});
