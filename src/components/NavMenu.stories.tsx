import { expect, fn, waitFor } from "storybook/test";
import preview from "../../.storybook/preview";
import { InsightsIcon, OverviewIcon, SettingsIcon, TagIcon } from "./Icons";
import { NavMenu } from "./NavMenu";

const meta = preview.meta({
  title: "NavMenu",
  component: NavMenu<string>,
  args: {
    current: "insights",
    onPick: fn(),
    onClose: fn(),
    entries: [
      { value: "overview", label: "Overview", icon: () => <OverviewIcon /> },
      { value: "insights", label: "Insights", icon: () => <InsightsIcon /> },
      { value: "tags", label: "Tags", icon: () => <TagIcon /> },
      { value: "settings", label: "Settings", icon: () => <SettingsIcon /> },
    ],
  },
});

export const All = meta.story({
  name: "NavMenu",
  play: async ({ args, canvas, userEvent }) => {
    const current = canvas.getByRole("button", { name: "Insights" });
    await expect(current).toHaveAttribute("aria-current", "page");
    await waitFor(() => expect(current).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "Tags" }));
    await expect(args.onPick).toHaveBeenCalledWith("tags");
    await userEvent.click(canvas.getByRole("button", { name: "Close menu" }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  },
});
