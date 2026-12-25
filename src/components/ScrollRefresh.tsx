import { useScrollRefresh } from "../hooks/useScrollRefresh";
import { Avatar } from "./Avatar";
import { SyncIcon } from "./Icons";

const MAX_HEIGHT = 100;

export function ScrollRefresh(props: { onTrigger?: () => unknown }) {
  const { percentage } = useScrollRefresh(props.onTrigger);
  const clampedPercentage = () => Math.min(percentage(), 1);

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: `${MAX_HEIGHT * (1 - Math.exp(-2 * clampedPercentage()))}px`,
        opacity: percentage(),
        "z-index": 15,
      }}
    >
      <Avatar>
        <span style={{ transform: `rotate(${-clampedPercentage() * 360}deg)` }}>
          <SyncIcon />
        </span>
      </Avatar>
    </div>
  );
}
