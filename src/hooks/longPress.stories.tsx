import { expect, fireEvent, fn, waitFor } from "storybook/test";
import preview from "../../.storybook/preview";
import { Button } from "../components/Button";
import { List, ListRow } from "../components/List";
import { longPress } from "./longPress";

const onPress = fn();
const onLongPress = fn();

const meta = preview.meta({ title: "longPress" });

export const Behavior = meta.story({
  tags: ["!dev"],
  render: () => <Button {...longPress({ onPress, onLongPress })}>Press me</Button>,
  play: async ({ canvas, userEvent }) => {
    onPress.mockClear();
    onLongPress.mockClear();
    const button = canvas.getByRole("button");
    const down = { isPrimary: true, button: 0, clientX: 5, clientY: 5 };

    await userEvent.click(button);
    await expect(onPress).toHaveBeenCalledOnce();

    fireEvent.pointerDown(button, down);
    await waitFor(() => expect(onLongPress).toHaveBeenCalledOnce());
    fireEvent.pointerUp(button);
    fireEvent.click(button);
    await expect(onPress).toHaveBeenCalledOnce();

    // Scrolling is neither.
    fireEvent.pointerDown(button, down);
    fireEvent.pointerMove(button, { clientX: 5, clientY: 40 });
    await new Promise((resolve) => setTimeout(resolve, 600));
    await expect(onLongPress).toHaveBeenCalledOnce();

    // No click follows this long press, so the next activation counts.
    fireEvent.pointerDown(button, down);
    await waitFor(() => expect(onLongPress).toHaveBeenCalledTimes(2));
    fireEvent.pointerLeave(button);
    button.focus();
    await userEvent.keyboard("{Enter}");
    await expect(onPress).toHaveBeenCalledTimes(2);

    // Nor does it suppress the context menu of a later right-click.
    fireEvent.pointerDown(button, down);
    await waitFor(() => expect(onLongPress).toHaveBeenCalledTimes(3));
    fireEvent.pointerLeave(button);
    fireEvent.pointerDown(button, { ...down, button: 2 });
    await expect(fireEvent.contextMenu(button)).toBe(true);
  },
});

export const InListRow = meta.story({
  tags: ["!dev"],
  render: () => (
    <List>
      <ListRow title="Only button props" buttonProps={longPress({ onPress, onLongPress })} />
      <ListRow
        title="With a click of its own"
        onClick={onPress}
        buttonProps={longPress({ onPress, onLongPress })}
      />
    </List>
  ),
  play: async ({ canvas, userEvent }) => {
    const rows = canvas.getAllByRole("button");
    await expect(rows).toHaveLength(2);
    for (const row of rows) {
      onPress.mockClear();
      onLongPress.mockClear();

      await userEvent.click(row);
      await expect(onPress).toHaveBeenCalledOnce();

      fireEvent.pointerDown(row, { isPrimary: true, button: 0, clientX: 5, clientY: 5 });
      await waitFor(() => expect(onLongPress).toHaveBeenCalledOnce());
      fireEvent.pointerUp(row);
      fireEvent.click(row);
      await expect(onPress).toHaveBeenCalledOnce();
    }
  },
});
