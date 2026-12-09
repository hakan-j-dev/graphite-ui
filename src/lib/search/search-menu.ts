// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Component, Snippet } from "svelte";
import type { HTMLAttributes, SVGAttributes } from "svelte/elements";
import type { Writable } from "svelte/store";
export type SearchMenuMatch = (
  text: string,
  query: string,
) => { matched: boolean; indices?: number[] };
export type SearchMenuSegment = { text: string; match: boolean };
export type SearchMenuSelectDetail = {
  value: string;
  item: { text?: string; value?: string; href?: string };
  event: Event;
};
export type CarbonSearchMenuContext = {
  query: Writable<string>;
  shouldFilter: Writable<boolean>;
  match: Writable<SearchMenuMatch>;
  highlightedId: Writable<string | null>;
  hasPrimaryItems: Writable<boolean>;
  setActiveId: (value: string | null) => void;
  selectItem: (detail: SearchMenuSelectDetail) => void;
  registerItem: (
    id: string,
    filterable: boolean | undefined,
    inDividerGroup?: boolean,
  ) => void;
  unregisterItem: (id: string) => void;
};
export type CarbonSearchMenuGroupContext = {
  divider: boolean;
  filter: Writable<boolean | undefined>;
  registerItem: (id: string) => void;
  unregisterItem: (id: string) => void;
};
export type SearchMenuGroupProps = {
  label?: string;
  filter?: boolean;
  divider?: boolean;
  children?: Snippet;
  action?: Snippet;
};
export type SearchMenuItemSlotProps = {
  query: string;
  matched: boolean;
  indices: number[];
  segments: SearchMenuSegment[];
};
export type SearchMenuItemProps = Omit<
  HTMLAttributes<HTMLElement>,
  "children" | "onselect"
> & {
  text?: string;
  value?: string;
  href?: string;
  icon?: Component<SVGAttributes<SVGSVGElement>>;
  iconRight?: Component<SVGAttributes<SVGSVGElement>>;
  disabled?: boolean;
  persistent?: boolean;
  filter?: boolean;
  children?: Snippet<[SearchMenuItemSlotProps]>;
  onselect?: (event: CustomEvent<SearchMenuSelectDetail>) => void;
};

export function moveSearchIndex(index: number, step: number, length: number) {
  const LAST_INDEX = -1;
  if (length <= 0) return LAST_INDEX;
  const next = index + step;
  if (next < 0) return length - 1;
  if (next >= length) return 0;
  return next;
}
export function scrollSearchOption(node: HTMLElement) {
  const container = node.closest('[role="listbox"]');
  if (
    !(container instanceof HTMLElement) ||
    container.scrollHeight <= container.clientHeight
  )
    return;
  const item = node.getBoundingClientRect(),
    bounds = container.getBoundingClientRect();
  if (item.top < bounds.top) container.scrollTop -= bounds.top - item.top;
  else if (item.bottom > bounds.bottom)
    container.scrollTop += item.bottom - bounds.bottom;
}
