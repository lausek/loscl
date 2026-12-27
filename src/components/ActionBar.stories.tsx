import preview from "../../.storybook/preview";
import { ActionBar } from "./ActionBar";
import { Button, IconButton } from "./Button";
import { CloseIcon, CopyIcon, MoveIcon } from "./Icons";
import { ProgressBar } from "./ProgressBar";

const meta = preview.meta({ title: "ActionBar", component: ActionBar });

export const All = meta.story({
  name: "ActionBar",
  render: () => (
    <div style={{ display: "grid", "grid-template-columns": "minmax(0, 1fr)", gap: "24px" }}>
      <ActionBar
        label="Selection"
        actions={
          <>
            <IconButton label="Copy">
              <CopyIcon />
            </IconButton>
            <IconButton label="Move">
              <MoveIcon />
            </IconButton>
            <IconButton label="Clear selection">
              <CloseIcon />
            </IconButton>
          </>
        }
      >
        3 selected
      </ActionBar>
      <ActionBar label="Copying" actions={<Button variant="tonal">Cancel</Button>}>
        Copying Holidays
        <ProgressBar label="Copying Holidays" value={0.4} />
      </ActionBar>
    </div>
  ),
});
