import type { Component, Snippet } from "svelte";
import type { HTMLAttributes, HTMLButtonAttributes } from "svelte/elements";
import type { Readable, Writable } from "svelte/store";
export type OverflowCloseDetail = {
  trigger: "outside-click" | "escape-key" | "toggle" | "item-select";
  index?: number;
  text?: string;
};
export type OverflowMenuProps = Omit<
  HTMLButtonAttributes,
  "children" | "id" | "onclose"
> & {
  size?: "xs" | "sm" | "xl";
  direction?: "top" | "bottom";
  open?: boolean;
  light?: boolean;
  disabled?: boolean;
  flipped?: boolean;
  maxHeight?: number | string;
  menuOptionsClass?: string;
  icon?: Component<{ class?: string; "aria-label"?: string; title?: string }>;
  iconClass?: string;
  iconDescription?: string;
  id?: string;
  buttonRef?: HTMLButtonElement | null;
  menuRef?: HTMLUListElement | null;
  portalMenu?: boolean;
  menu?: Snippet;
  children?: Snippet;
  onclose?: (event: CustomEvent<OverflowCloseDetail>) => void;
};
export type OverflowItemRegistration = {
  id: string;
  text: string;
  primaryFocus: boolean;
  disabled: boolean;
  index: number;
};
export type CarbonOverflowMenuContext = {
  focusedId: Writable<string | undefined>;
  items: Writable<readonly OverflowItemRegistration[]>;
  itemsById: Readable<Record<string, OverflowItemRegistration>>;
  add: (item: Omit<OverflowItemRegistration, "index">) => void;
  remove: (id: string) => void;
  update: (id: string, item: OverflowItemRegistration) => void;
  first: () => void;
  last: () => void;
  readonly size: "xs" | "sm" | "xl" | undefined;
};
export type OverflowMenuItemProps = Omit<
  HTMLAttributes<HTMLLIElement>,
  "children" | "id" | "onclick" | "onkeydown"
> & {
  text?: string;
  icon?: Component;
  iconRight?: Component;
  href?: string;
  target?: string;
  rel?: string;
  primaryFocus?: boolean;
  disabled?: boolean;
  hasDivider?: boolean;
  danger?: boolean;
  requireTitle?: boolean;
  id?: string;
  ref?: HTMLButtonElement | HTMLAnchorElement | null;
  children?: Snippet;
  iconChildren?: Snippet;
  iconRightChildren?: Snippet;
  onclick?: (event: CustomEvent<MouseEvent>) => void;
  onkeydown?: (
    event: KeyboardEvent & {
      currentTarget: EventTarget & (HTMLAnchorElement | HTMLButtonElement);
    },
  ) => void;
};
