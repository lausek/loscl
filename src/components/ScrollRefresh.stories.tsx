import { createSignal } from "solid-js";
import preview from "../../.storybook/preview";
import { AppBar, Content } from "../components/AppBar";
import { ScrollRefresh } from "../components/ScrollRefresh";

function Wrapper() {
  const [triggered, setTriggered] = createSignal(0);
  return (
    <>
      <AppBar title="App" />
      <Content>
        <ScrollRefresh onTrigger={() => setTriggered((x) => x + 1)} />
        <ol>
          <li>Triggered = {triggered}</li>
        </ol>
      </Content>
    </>
  );
}

const meta = preview.meta({
  title: "ScrollRefresh",
  component: Wrapper,
  args: { title: "Overview" },
  parameters: { layout: "fullscreen" },
});

export const All = meta.story({
  name: "ScrollRefresh",
  render: () => <Wrapper />,
});
