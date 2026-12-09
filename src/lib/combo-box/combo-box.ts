import type { Component, Snippet } from "svelte";
import type { HTMLInputAttributes } from "svelte/elements";
import type { DropdownVirtualize } from "../list-box/dropdown-virtual.js";
import type { ListBoxMenuIconTranslationId } from "../list-box/list-box.js";

export type ComboBoxItem<Id = unknown> = {
  id: Id;
  text: string;
  disabled?: boolean;
  icon?: Component<{
    size?: number;
    class?: string;
    "aria-hidden"?: "true" | "false" | boolean;
  }>;
};
export type ComboBoxSlot<Item> = {
  item: Item;
  index: number;
  selected: boolean;
  highlighted: boolean;
};
export type ComboBoxClose = "escape-key" | "outside-click" | "select";
export type ComboBoxProps<Item extends ComboBoxItem> = Omit<
  HTMLInputAttributes,
  | "children"
  | "size"
  | "value"
  | "disabled"
  | "readonly"
  | "onselect"
  | "onclear"
  | "onclose"
  | "onscroll"
  | "onscrollend"
> & {
  items?: readonly Item[];
  itemToString?: (item: Item) => string;
  selectedId?: Item["id"];
  value?: string;
  disabled?: boolean;
  readonly?: boolean;
  direction?: "bottom" | "top";
  size?: "xs" | "sm" | "lg" | "xl";
  labelText?: string;
  hideLabel?: boolean;
  helperText?: string;
  invalidText?: string;
  invalid?: boolean;
  warn?: boolean;
  warnText?: string;
  light?: boolean;
  open?: boolean;
  fluid?: boolean;
  condensed?: boolean;
  allowCustomValue?: boolean;
  clearFilterOnOpen?: boolean;
  selectTextOnFocus?: boolean;
  openOnClear?: boolean;
  typeahead?: boolean;
  autoHighlight?: "none" | "first-match";
  shouldFilterItem?: (item: Item, value: string) => boolean;
  filterMode?: "remove" | "hide";
  translateWithId?: (
    id: ListBoxMenuIconTranslationId,
  ) => string | null | undefined;
  translateWithIdSelection?: (
    id: "clearSelection",
  ) => string | null | undefined;
  selectionClearedText?: string;
  filterResultsText?: (count: number) => string;
  ref?: HTMLInputElement | null;
  listRef?: HTMLDivElement | null;
  virtualize?: DropdownVirtualize;
  wrapOptions?: boolean;
  portalMenu?: boolean;
  children?: Snippet<[ComboBoxSlot<Item>]>;
  icon?: Snippet<[ComboBoxSlot<Item>]>;
  iconRight?: Snippet<[ComboBoxSlot<Item>]>;
  labelChildren?: Snippet;
  decorator?: Snippet;
  slug?: Snippet;
  onselect?: (
    event: CustomEvent<{
      selectedId: Item["id"];
      selectedItem: Item | undefined;
    }>,
  ) => void;
  onclear?: (event: CustomEvent<KeyboardEvent | MouseEvent>) => void;
  onclose?: (event: CustomEvent<{ trigger: ComboBoxClose }>) => void;
  onscroll?: (event: Event) => void;
  onscrollend?: (
    event: CustomEvent<{
      scrollTop: number;
      scrollHeight: number;
      clientHeight: number;
    }>,
  ) => void;
};

export function defaultShouldFilter() {
  return true;
}
export function autocompleteCustomFilter<Item>(
  item: Item,
  value: string,
  getLabel: (item: Item) => string,
) {
  return (
    value.length === 0 ||
    String(getLabel(item) ?? "")
      .toLowerCase()
      .startsWith(value.toLowerCase())
  );
}
export function moveComboBoxIndex(index: number, step: number, length: number) {
  let next = index + step;
  if (next < 0) next = length - 1;
  else if (next >= length) next = 0;
  return next;
}
