import { createSignal } from "solid-js";
import { expect, spyOn, waitFor } from "storybook/test";
import preview from "../../.storybook/preview";
import { TOKENS } from "../styles/tokens";
import tokensCss from "../styles/tokens.css?raw";
import { Button } from "./Button";
import { Chip } from "./Chip";
import { Checkbox } from "./Form";
import { LosclProvider, type Mode, type Theme } from "./LosclProvider";
import { SegmentedControl } from "./SegmentedControl";

const MODES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

const BLUE: Theme = {
  common: { "font-body": "Georgia, serif" },
  light: { accent: "#0b57d0" },
  dark: { accent: "#8ab4f8" },
};

const meta = preview.meta({
  title: "LosclProvider",
  component: LosclProvider,
  // The preview wraps every other story in a provider of its own.
  parameters: { ownProvider: true },
  args: { children: null },
  render: (_, { globals }) => {
    const [mode, setMode] = createSignal<Mode>(() => globals.theme);
    const [custom, setCustom] = createSignal(false);
    return (
      <LosclProvider mode={mode()} theme={custom() ? BLUE : undefined}>
        <div style={{ display: "grid", gap: "16px", "justify-items": "start" }}>
          <SegmentedControl label="Mode" options={MODES} value={mode()} onChange={setMode} />
          <Checkbox checked={custom()} onChange={setCustom}>
            Custom theme
          </Checkbox>
          <Button>Save</Button>
          <Chip>Housing</Chip>
        </div>
      </LosclProvider>
    );
  },
});

const root = document.documentElement;
const token = (name: string) => getComputedStyle(root).getPropertyValue(`--${name}`);

export const All = meta.story({ name: "LosclProvider" });

/** Only for the tests: `!dev` keeps it out of the sidebar. */
export const Switching = meta.story({ tags: ["!dev"] });

Switching.test("applies the custom tokens of the current mode", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Light" }));
  await userEvent.click(canvas.getByRole("checkbox", { name: "Custom theme" }));
  await waitFor(() => expect(token("accent")).toBe("#0b57d0"));
  await expect(token("font-body")).toBe("Georgia, serif");

  await userEvent.click(canvas.getByRole("button", { name: "Dark" }));
  await waitFor(() => expect(token("accent")).toBe("#8ab4f8"));
  await expect(token("font-body")).toBe("Georgia, serif");
});

Switching.test("goes back to the defaults", async ({ canvas, userEvent }) => {
  const checkbox = canvas.getByRole("checkbox", { name: "Custom theme" });
  await userEvent.click(canvas.getByRole("button", { name: "Dark" }));
  await userEvent.click(checkbox);
  await waitFor(() => expect(token("accent")).toBe("#8ab4f8"));
  await userEvent.click(checkbox);
  await waitFor(() => expect(token("accent")).toBe("#f0f0f0"));
  await expect(root.style).toHaveLength(0);
});

export const UnsetModeToken = meta.story({
  tags: ["!dev"],
  render: () => (
    <LosclProvider theme={{ common: { accent: "red" }, light: { accent: undefined } }}>
      {null}
    </LosclProvider>
  ),
  play: async () => {
    await waitFor(() => expect(root.style.getPropertyValue("--accent")).toBe("red"));
  },
});

const system = Object.assign(new EventTarget(), { matches: false });

export const FollowingTheSystem = meta.story({
  tags: ["!dev"],
  beforeEach: () => {
    system.matches = false;
    const matchMedia = window.matchMedia.bind(window);
    const spy = spyOn(window, "matchMedia").mockImplementation((query) =>
      query === "(prefers-color-scheme: dark)" ? (system as MediaQueryList) : matchMedia(query),
    );
    return () => spy.mockRestore();
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "System" }));
    await waitFor(() => expect(root.dataset.theme).toBe("light"));
    system.matches = true;
    system.dispatchEvent(new Event("change"));
    await waitFor(() => expect(root.dataset.theme).toBe("dark"));
  },
});

export const TokenNames = meta.story({
  tags: ["!dev"],
  play: async () => {
    const inCss = new Set([...tokensCss.matchAll(/^\s*--([\w-]+):/gm)].map(([, name]) => name));
    await expect([...inCss].sort()).toEqual([...TOKENS].sort());
  },
});
