import { createSignal, Show } from "solid-js";
import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { AppBar, Content } from "./AppBar";
import { Avatar } from "./Avatar";
import { Button, IconButton } from "./Button";
import { Card, Hero } from "./Card";
import { Chip } from "./Chip";
import { InsightsIcon, MenuIcon, OverviewIcon, SettingsIcon, SyncIcon } from "./Icons";
import { List, ListRow } from "./List";
import { NavMenu } from "./NavMenu";
import { SectionTitle } from "./Section";

const meta = preview.meta({
  title: "AppBar",
  component: AppBar,
  args: { title: "Overview" },
  parameters: { layout: "fullscreen" },
});

/** The components together, as an app would lay them out. */
export const All = meta.story({
  name: "AppBar",
  args: { status: "Last sync 5 minutes ago" },
  render: (args) => {
    const [menuOpen, setMenuOpen] = createSignal(false);
    return (
      <>
        <AppBar
          title={args.title}
          status={args.status}
          actions={
            <>
              <IconButton label="Sync">
                <SyncIcon />
              </IconButton>
              <IconButton label="Open menu" onClick={() => setMenuOpen(true)}>
                <MenuIcon />
              </IconButton>
            </>
          }
        />
        <Content>
          <div style={{ display: "grid", gap: "24px" }}>
            <Hero label="December" value="1.842 €">
              120 € less than in November
            </Hero>
            <section>
              <SectionTitle>Today</SectionTitle>
              <List>
                <ListRow
                  leading={<Avatar color="var(--series-2)">🛒</Avatar>}
                  title="Supermarket"
                  subtitle={<Chip>Groceries</Chip>}
                  trailing="-23,45 €"
                  onClick={() => {}}
                />
                <ListRow
                  leading={<Avatar>?</Avatar>}
                  title="Unknown merchant"
                  subtitle={<Chip variant="outlined">Untagged</Chip>}
                  trailing="-12,00 €"
                  onClick={() => {}}
                />
              </List>
            </section>
            <Card title="Import older bookings">
              <p style={{ margin: "0 0 12px" }}>Reads the CSV export of your bank.</p>
              <Button variant="tonal">Choose a file</Button>
            </Card>
          </div>
        </Content>
        <Show when={menuOpen()}>
          <NavMenu
            current="overview"
            entries={[
              { value: "overview", label: "Overview", icon: () => <OverviewIcon /> },
              { value: "insights", label: "Insights", icon: () => <InsightsIcon /> },
              { value: "settings", label: "Settings", icon: () => <SettingsIcon /> },
            ]}
            onPick={() => setMenuOpen(false)}
            onClose={() => setMenuOpen(false)}
          />
        </Show>
      </>
    );
  },
  play: async ({ canvas }) => {
    const height = document.documentElement.style.getPropertyValue("--appbar-height");
    await expect(height).toBe(`${canvas.getByRole("banner").offsetHeight}px`);
  },
});
