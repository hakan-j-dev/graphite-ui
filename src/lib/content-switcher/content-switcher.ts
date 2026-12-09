import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { Readable, Writable } from "svelte/store";
import type { ControlLayout } from "../internal/control-layout.js";

export type ContentSwitcherProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onchange"
> & {
  selectedIndex?: number;
  selectedId?: string;
  size?: "sm" | "xl";
  selectionMode?: "automatic" | "manual";
  lowContrast?: boolean;
  ref?: HTMLDivElement | null;
  layout?: ControlLayout;
  children?: Snippet;
  content?: Snippet;
  onchange?: (event: CustomEvent<number>) => void;
};
export type SwitchRegistration = {
  id: string;
  text: string;
  selected: boolean;
  icon: boolean;
  disabled: boolean;
};
export type CarbonContentSwitcherContext = {
  currentId: Writable<string | null>;
  activeTooltip: Writable<string | null>;
  tabStopId: Readable<string | null>;
  pairs: Readable<{
    panelBySwitch: Record<string, string>;
    switchByPanel: Record<string, string>;
  }>;
  add: (data: SwitchRegistration) => void;
  remove: (id: string) => void;
  update: (id: string) => void;
  setDisabled: (id: string, disabled: boolean) => void;
  addPanel: (id: string) => void;
  removePanel: (id: string) => void;
  readonly iconOnly: boolean;
  readonly lowContrast: boolean;
  readonly size: "sm" | "xl" | undefined;
};
export const contentSwitcherContext = "carbon:ContentSwitcher";
