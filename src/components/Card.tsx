import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

export interface CardProps {
  title?: string;
  class?: JSX.ClassValue;
  children: JSX.Element;
}

/** A block of related content, set off from the page. */
export function Card(props: CardProps) {
  return (
    <section class={["loscl-card", props.class]}>
      <Show when={props.title}>{(title) => <h2 class="loscl-card-title">{title()}</h2>}</Show>
      {props.children}
    </section>
  );
}

export interface HeroProps {
  label: string;
  value: string;
  /** Smaller details below the value. */
  children?: JSX.Element;
}

/** The one number a page is about. */
export function Hero(props: HeroProps) {
  return (
    <section class="loscl-hero">
      <div class="loscl-hero-label">{props.label}</div>
      <div class="loscl-hero-value">{props.value}</div>
      <Show when={props.children}>{(note) => <div class="loscl-hero-note">{note()}</div>}</Show>
    </section>
  );
}
