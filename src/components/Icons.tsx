import type { JSX } from "@solidjs/web";

export interface IconProps {
  /** Width and height in pixels. */
  size?: number;
}

/** The frame of every icon: a 24-unit grid drawn with 2-unit lines in the text color. */
export function Icon(props: IconProps & { class?: JSX.ClassValue; children: JSX.Element }) {
  return (
    <svg
      width={props.size ?? 24}
      height={props.size ?? 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      class={["loscl-icon", props.class]}
    >
      {props.children}
    </svg>
  );
}

export const MenuIcon = (props: IconProps) => (
  <Icon size={props.size}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </Icon>
);

export const CloseIcon = (props: IconProps) => (
  <Icon size={props.size}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Icon>
);

export const PlusIcon = (props: IconProps) => (
  <Icon size={props.size}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

export const EditIcon = (props: IconProps) => (
  <Icon size={props.size ?? 20}>
    <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-4-4L4 16v4zM13.5 6.5l4 4" />
  </Icon>
);

export const TrashIcon = (props: IconProps) => (
  <Icon size={props.size ?? 18}>
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12M9 7V4h6v3" />
  </Icon>
);

export const SearchIcon = (props: IconProps) => (
  <Icon size={props.size ?? 18}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4" />
  </Icon>
);

/** Points right, and down while `open`. */
export const ChevronIcon = (props: IconProps & { open?: boolean }) => (
  <Icon size={props.size ?? 20} class={["loscl-icon-turn", { "loscl-icon-open": props.open }]}>
    <path d="m9 6 6 6-6 6" />
  </Icon>
);

/** Two arrows in a circle, turning while `spinning`. */
export const SyncIcon = (props: IconProps & { spinning?: boolean }) => (
  <Icon size={props.size} class={{ "loscl-icon-spinning": props.spinning }}>
    <path d="M20 11a8 8 0 0 0-14.6-4.5M4 3.5V7h3.5" />
    <path d="M4 13a8 8 0 0 0 14.6 4.5M20 20.5V17h-3.5" />
  </Icon>
);

/** A funnel; filled while a filter is set. */
export const FilterIcon = (props: IconProps & { active?: boolean }) => (
  <Icon size={props.size ?? 20}>
    <path d="M4 5h16l-6.2 7.4V18l-3.6 2v-7.6z" fill={props.active ? "currentColor" : "none"} />
  </Icon>
);

/** Lines shrinking toward an arrow down; bolder while a sort other than the default is set. */
export const SortIcon = (props: IconProps & { active?: boolean }) => (
  <Icon size={props.size ?? 20}>
    <path d="M4 6h9M4 12h6M4 18h3" stroke-width={props.active ? 2.6 : 2} />
    <path d="M17 5v14M14 16l3 3 3-3" />
  </Icon>
);

export const SettingsIcon = (props: IconProps) => (
  <Icon size={props.size}>
    <path d="M4 7h9M18 7h2M4 17h3M12 17h8" />
    <circle cx="15.5" cy="7" r="2.3" />
    <circle cx="9.5" cy="17" r="2.3" />
  </Icon>
);

/** Three bars of a chart. */
export const OverviewIcon = (props: IconProps) => (
  <Icon size={props.size}>
    <path d="M5 20V12M12 20V5M19 20v-6" stroke-width="2.6" />
  </Icon>
);

/** A trend line rising through data points. */
export const InsightsIcon = (props: IconProps) => (
  <Icon size={props.size}>
    <path d="M4 18l5-5.5 4 3 7-8" />
    <path d="M15.5 7.5H20V12" />
  </Icon>
);

export const TagIcon = (props: IconProps) => (
  <Icon size={props.size}>
    <path d="M3.5 11.6V4.5a1 1 0 0 1 1-1h7.1l8.9 8.9-8.1 8.1z" />
    <circle cx="8" cy="8" r="1.4" fill="currentColor" stroke="none" />
  </Icon>
);

/** A list with a short mark before each line. */
export const ListIcon = (props: IconProps) => (
  <Icon size={props.size}>
    <path d="M4 6h3M4 12h3M4 18h3M11 6h9M11 12h9M11 18h9" />
  </Icon>
);

/** A clock with an arrow turning back. */
export const HistoryIcon = (props: IconProps) => (
  <Icon size={props.size ?? 20}>
    <path d="M3.5 12a8.5 8.5 0 1 0 2.5-6M3.5 3.5V8H8" />
    <path d="M12 7.5V12l3 2" />
  </Icon>
);
