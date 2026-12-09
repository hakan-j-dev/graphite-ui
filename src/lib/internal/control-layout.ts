import { getContext, setContext } from "svelte";

export type ControlLayout = "block" | "inline";

const buttonGroup = Symbol("careflow-button-group");

export function provideButtonGroup() {
  setContext(buttonGroup, true);
}

export function isInButtonGroup(): boolean {
  return getContext<boolean | undefined>(buttonGroup) ?? false;
}
