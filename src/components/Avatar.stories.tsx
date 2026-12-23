import { For } from "solid-js";
import preview from "../../.storybook/preview";
import { Avatar, SelectionMark } from "./Avatar";

const meta = preview.meta({ title: "Avatar", component: Avatar });

const row = { display: "flex", "flex-wrap": "wrap", gap: "8px" } as const;

export const All = meta.story({
  name: "Avatar",
  render: () => (
    <div style={{ display: "grid", gap: "16px" }}>
      <div style={row}>
        <Avatar>🛒</Avatar>
        <Avatar>?</Avatar>
      </div>
      <div style={row}>
        <For each={[1, 2, 3, 4, 5, 6, 7, 8]}>
          {(slot) => <Avatar color={`var(--series-${slot})`}>🛒</Avatar>}
        </For>
      </div>
      <div style={row}>
        <SelectionMark selected={false} />
        <SelectionMark selected />
      </div>
    </div>
  ),
});
