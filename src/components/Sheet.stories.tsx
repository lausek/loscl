import { createSignal, Show } from "solid-js";
import { expect, fn, waitFor } from "storybook/test";
import preview from "../../.storybook/preview";
import { Button } from "./Button";
import { Field, TextInput } from "./Form";
import { ConfirmSheet, Sheet } from "./Sheet";

const onConfirm = fn();

const meta = preview.meta({
  title: "Sheet",
  component: Sheet,
  args: { title: "New tag", onClose: fn(), children: null },
  render: (args) => {
    const [open, setOpen] = createSignal<"form" | "confirm" | null>(null);
    const close = () => {
      args.onClose();
      setOpen(null);
    };
    return (
      <div style={{ display: "grid", gap: "16px", "justify-items": "start" }}>
        <Button onClick={() => setOpen("form")}>Add tag</Button>
        <Button variant="danger" onClick={() => setOpen("confirm")}>
          Delete tag
        </Button>
        <Show when={open() === "form"}>
          <Sheet title={args.title} onClose={close}>
            <div style={{ display: "grid", gap: "12px" }}>
              <Field label="Name">
                <TextInput />
              </Field>
              <Button onClick={close}>Add</Button>
            </div>
          </Sheet>
        </Show>
        <Show when={open() === "confirm"}>
          <ConfirmSheet
            title='Delete "Housing"?'
            message="Its movements move to Fixed costs."
            confirmLabel="Delete"
            onConfirm={() => {
              onConfirm();
              setOpen(null);
            }}
            onCancel={close}
          />
        </Show>
      </div>
    );
  },
});

export const All = meta.story({ name: "Sheet" });

/** Only for the tests: `!dev` keeps it out of the sidebar. */
export const FormOpen = meta.story({
  tags: ["!dev"],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add tag" }));
    await expect(await canvas.findByRole("dialog", { name: "New tag" })).toBeVisible();
  },
});

export const FocusOnSheet = meta.story({
  tags: ["!dev"],
  render: (args) => (
    <Sheet title={args.title} onClose={args.onClose} initialFocus="sheet">
      <Field label="Name">
        <TextInput />
      </Field>
    </Sheet>
  ),
  play: async ({ canvas }) => {
    const dialog = await canvas.findByRole("dialog");
    await waitFor(() => expect(dialog.firstElementChild).toHaveFocus());
    await expect(canvas.getByLabelText("Name")).not.toHaveFocus();
  },
});

FormOpen.test("closes once and gives the focus back", async ({ args, canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Add" }));
  await waitFor(() => expect(canvas.queryByRole("dialog")).toBeNull());
  await expect(canvas.getByRole("button", { name: "Add tag" })).toHaveFocus();
  // The native close event arrives late; it must not count as a second close.
  await new Promise((resolve) => setTimeout(resolve, 50));
  await expect(args.onClose).toHaveBeenCalledOnce();
});

FormOpen.test("closes on a click beside it, not inside", async ({ args, canvas, userEvent }) => {
  const dialog = canvas.getByRole("dialog");
  await userEvent.click(canvas.getByRole("heading", { name: "New tag" }));
  await expect(args.onClose).not.toHaveBeenCalled();
  // The browser targets the dialog itself for clicks on its backdrop.
  await userEvent.click(dialog);
  await waitFor(() => expect(canvas.queryByRole("dialog")).toBeNull());
});

FormOpen.test("closes when the browser cancels it", async ({ args, canvas }) => {
  // What Escape does; scripted key events do not reach the browser's own handling.
  canvas.getByRole("dialog").dispatchEvent(new Event("cancel", { cancelable: true }));
  await waitFor(() => expect(canvas.queryByRole("dialog")).toBeNull());
  await expect(args.onClose).toHaveBeenCalledOnce();
});

FormOpen.test("stays open when a file input inside is cancelled", async ({ args, canvas }) => {
  canvas.getByLabelText("Name").dispatchEvent(new Event("cancel", { bubbles: true }));
  await expect(args.onClose).not.toHaveBeenCalled();
});

export const ConfirmOpen = meta.story({
  tags: ["!dev"],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Delete tag" }));
    await waitFor(() => expect(canvas.getByRole("button", { name: "Cancel" })).toHaveFocus());
  },
});

ConfirmOpen.test("confirms without cancelling", async ({ args, canvas, userEvent }) => {
  onConfirm.mockClear();
  await userEvent.click(canvas.getByRole("button", { name: "Delete" }));
  await expect(onConfirm).toHaveBeenCalledOnce();
  await expect(args.onClose).not.toHaveBeenCalled();
});
