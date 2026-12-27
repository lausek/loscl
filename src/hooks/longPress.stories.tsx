import { expect, fireEvent, fn, waitFor } from "storybook/test";
import preview from "../../.storybook/preview";
import { Button } from "../components/Button";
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
  },
});
