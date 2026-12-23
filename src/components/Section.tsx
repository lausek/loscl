import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

export interface SectionProps {
  title: string;
  /** What the section shows, in a line or two. */
  subtitle?: JSX.Element;
  children: JSX.Element;
}

/** A part of a page with a heading of its own. */
export function Section(props: SectionProps) {
  return (
    <section>
      <div class="loscl-section-head">
        <h2 class="loscl-section-heading">{props.title}</h2>
        <Show when={props.subtitle}>
          {(subtitle) => <p class="loscl-section-subtitle">{subtitle()}</p>}
        </Show>
      </div>
      {props.children}
    </section>
  );
}

/** The quiet label above a list or another block, e.g. the day of its entries. */
export function SectionTitle(props: { children: JSX.Element }) {
  return <h2 class="loscl-section-title">{props.children}</h2>;
}
