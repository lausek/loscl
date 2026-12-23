/** Spells out a state for an `aria-*` attribute, which needs "false" where `false` would remove it. */
export function ariaState(state: boolean | undefined) {
  if (state === undefined) return undefined;
  return state ? "true" : "false";
}
