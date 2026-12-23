import { expect, fn } from "storybook/test";
import preview from "../../.storybook/preview";
import { Button, IconButton } from "./Button";
import { EditIcon, PlusIcon, TrashIcon } from "./Icons";

const meta = preview.meta({ title: "Button", component: Button, args: { onClick: fn() } });

export const All = meta.story({
  name: "Button",
  render: (args) => (
    <div style={{ display: "grid", gap: "16px", "justify-items": "start" }}>
      <Button onClick={args.onClick}>Primary</Button>
      <Button variant="tonal">Tonal</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="danger-solid">Danger solid</Button>
      <Button disabled>Disabled</Button>
      <div style={{ display: "flex", gap: "8px" }}>
        <IconButton label="Add">
          <PlusIcon />
        </IconButton>
        <IconButton label="Edit">
          <EditIcon />
        </IconButton>
        <IconButton label="Delete">
          <TrashIcon />
        </IconButton>
      </div>
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Primary" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});
