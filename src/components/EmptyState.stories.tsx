import preview from "../../.storybook/preview";
import { Button } from "./Button";
import { EmptyState } from "./EmptyState";
import { FolderIcon, SearchIcon } from "./Icons";

const meta = preview.meta({ title: "EmptyState", component: EmptyState });

export const All = meta.story({
  name: "EmptyState",
  render: () => (
    <>
      <EmptyState title="Nothing here yet" />
      <EmptyState icon={<SearchIcon />} title="No matches" subtitle="Try a shorter name." />
      <EmptyState
        icon={<FolderIcon />}
        title="No access to your files"
        subtitle="Allow access to all files in the system settings."
        action={<Button>Open settings</Button>}
      />
    </>
  ),
});
