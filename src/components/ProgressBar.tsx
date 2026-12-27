export interface ProgressBarProps {
  /** What is in progress, for screen readers. */
  label: string;
  /** From 0 to 1. Leave it out while the end is unknown. */
  value?: number;
}

/** A thin line that fills up, or keeps moving while the end is unknown. */
export function ProgressBar(props: ProgressBarProps) {
  const percent = () =>
    props.value === undefined ? undefined : Math.round(Math.min(Math.max(props.value, 0), 1) * 100);
  return (
    <div
      class="loscl-progress"
      role="progressbar"
      aria-label={props.label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent()}
    >
      <div
        class={["loscl-progress-fill", { "loscl-progress-unknown": percent() === undefined }]}
        style={{ width: percent() === undefined ? undefined : `${percent()}%` }}
      />
    </div>
  );
}
