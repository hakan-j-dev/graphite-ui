// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 MultiSelect의 선택값·네이티브 입력과 이름 있는 콘텐츠 계약이다.
import type { Snippet } from "svelte";
import type {
  HTMLInputAttributes,
  HTMLButtonAttributes,
} from "svelte/elements";
import type {
  ListBoxMenuIconTranslationId,
  ListBoxSelectionTranslationId,
} from "../list-box/list-box.js";
import type { DropdownVirtualize } from "../list-box/dropdown-virtual.js";

export type MultiSelectItem<Id = unknown> = {
  id: Id;
  text: string;
  disabled?: boolean;
  isSelectAll?: boolean;
  group?: string;
};
export type MultiSelectEntry<Item extends MultiSelectItem> = Item & {
  checked: boolean;
};
export type MultiSelectClose = "escape-key" | "outside-click";
export type MultiSelectSlot<Item> = {
  item: Item;
  index: number;
  selected: boolean;
  highlighted: boolean;
};
export type MultiSelectSelect<Item extends MultiSelectItem> = {
  selectedIds: Item["id"][];
  selected: Item[];
  unselected: Item[];
};
export type MultiSelectClearOptions = { focus?: boolean; open?: boolean };
export type CarbonMultiSelectContext = {
  declareRef: (entry: {
    key: "field" | "selection";
    ref: HTMLDivElement | HTMLButtonElement;
  }) => void;
};
type MultiSelectFieldHandler<Event extends FocusEvent | KeyboardEvent> = {
  handle(
    event: Event & {
      currentTarget: EventTarget & (HTMLInputElement | HTMLButtonElement);
    },
  ): unknown;
}["handle"];

export type MultiSelectProps<Item extends MultiSelectItem> = Omit<
  HTMLInputAttributes & HTMLButtonAttributes,
  | "children"
  | "size"
  | "type"
  | "value"
  | "onselect"
  | "onclear"
  | "onclose"
  | "onblur"
  | "onfocus"
  | "oninput"
  | "onkeydown"
  | "onkeyup"
  | "onpaste"
  | "onscroll"
  | "onscrollend"
> & {
  items?: readonly Item[];
  itemToString?: (item: Item) => string | Item["id"];
  itemToInput?: (item: Item) => {
    name?: string;
    labelText?: string;
    title?: string;
    value?: string;
  } | void;
  selectedIds?: readonly Item["id"][];
  value?: string;
  size?: "xs" | "sm" | "lg" | "xl";
  type?: "default" | "inline";
  direction?: "bottom" | "top";
  selectionFeedback?: "top" | "fixed" | "top-after-reopen";
  maxSelectedItems?: number;
  disabled?: boolean;
  filterable?: boolean;
  filterItem?: (item: Item, value: string) => boolean;
  selectTextOnFocus?: boolean;
  open?: boolean;
  light?: boolean;
  fluid?: boolean;
  condensed?: boolean;
  locale?: string;
  placeholder?: string;
  sortItem?: ((a: Item, b: Item) => number | void) | false;
  translateWithId?: (id: ListBoxMenuIconTranslationId) => string;
  translateWithIdSelection?: (id: ListBoxSelectionTranslationId) => string;
  labelText?: string;
  useTitleInItem?: boolean;
  invalid?: boolean;
  invalidText?: string;
  warn?: boolean;
  warnText?: string;
  helperText?: string;
  label?: string;
  hideLabel?: boolean;
  id?: string;
  readonly?: boolean;
  readonlyText?: string;
  maxSelectedText?: string;
  clearSelectionText?: string;
  selectionClearedText?: string;
  openOnClear?: boolean;
  filterResultsText?: (count: number) => string;
  name?: string;
  inputRef?: HTMLInputElement | null;
  multiSelectRef?: HTMLDivElement | null;
  fieldRef?: HTMLButtonElement | HTMLDivElement | null;
  selectionRef?: HTMLDivElement | null;
  highlightedId?: Item["id"] | null;
  sortedItems?: readonly MultiSelectEntry<Item>[];
  virtualize?: DropdownVirtualize;
  wrapOptions?: boolean;
  portalMenu?: boolean;
  listRef?: HTMLDivElement | null;
  children?: Snippet<[MultiSelectSlot<Item>]>;
  group?: Snippet<
    [{ group: string; items: readonly MultiSelectEntry<Item>[] }]
  >;
  labelChildren?: Snippet;
  decorator?: Snippet;
  slug?: Snippet;
  onselect?: (event: CustomEvent<MultiSelectSelect<Item>>) => void;
  onclear?: (event: CustomEvent<MouseEvent | KeyboardEvent>) => void;
  onclose?: (event: CustomEvent<{ trigger: MultiSelectClose }>) => void;
  onblur?: (event: FocusEvent | CustomEvent<FocusEvent>) => void;
  onfocus?: MultiSelectFieldHandler<FocusEvent> | null;
  oninput?: HTMLInputAttributes["oninput"];
  onkeydown?: MultiSelectFieldHandler<KeyboardEvent> | null;
  onkeyup?: MultiSelectFieldHandler<KeyboardEvent> | null;
  onpaste?: HTMLInputAttributes["onpaste"];
  onscroll?: (event: Event) => void;
  onscrollend?: (
    event: CustomEvent<{
      scrollTop: number;
      scrollHeight: number;
      clientHeight: number;
    }>,
  ) => void;
};

export const NO_HIGHLIGHT = -1;
export const NEXT_ITEM = 1;
export const PREVIOUS_ITEM = -1;
export const ITEM_INDEX_STEP = 1;
export const TYPEAHEAD_RESET_MS = 500;
export const FILTER_ANNOUNCEMENT_DELAY = 800;
const SINGLE_RESULT = 1;

export function defaultFilterItem<Item extends MultiSelectItem>(
  item: Item,
  value: string,
) {
  return item.text.toLowerCase().includes(value.trim().toLowerCase());
}
export function defaultFilterResultsText(count: number) {
  return count === 0
    ? "No results"
    : `${count} result${count === SINGLE_RESULT ? "" : "s"} available`;
}
export function indexById<Item extends { id: unknown }>(
  entries: readonly Item[],
) {
  const map = new Map<Item["id"], Item[]>();
  for (const entry of entries) {
    const bucket = map.get(entry.id);
    if (bucket) bucket.push(entry);
    else map.set(entry.id, [entry]);
  }
  return map;
}
export function sameIdSet<Id>(ids: readonly Id[], idSet: ReadonlySet<Id>) {
  if (ids.length < idSet.size || !ids.every((id) => idSet.has(id)))
    return false;
  return new Set(ids).size === idSet.size;
}
export function sameSelectedIds<Id>(a: readonly Id[], b: readonly Id[]) {
  return sameIdSet(a, new Set(b));
}
export function moveMultiSelectIndex(
  index: number,
  step: number,
  length: number,
) {
  if (length <= 0) return NO_HIGHLIGHT;
  const next = index + step;
  if (next < 0) return length - ITEM_INDEX_STEP;
  if (next >= length) return 0;
  return next;
}
export function isTypeaheadKey(event: KeyboardEvent) {
  return (
    event.key.length === SINGLE_RESULT &&
    event.key !== " " &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey
  );
}
export function typeaheadIndex<Item extends MultiSelectItem>({
  items,
  query,
  itemToString,
  index,
}: {
  items: readonly Item[];
  query: string;
  itemToString: (item: Item) => string;
  index: number;
}) {
  if (!items.length || query === "") return index;
  const needle = query.toLowerCase();
  const start = index >= 0 ? index + ITEM_INDEX_STEP : 0;
  for (let offset = 0; offset < items.length; offset++) {
    const candidate = (start + offset) % items.length;
    if (
      !items[candidate].disabled &&
      itemToString(items[candidate]).toLowerCase().startsWith(needle)
    )
      return candidate;
  }
  return index;
}
export function rangeSlice<Item>(
  items: readonly Item[],
  anchorIndex: number,
  targetIndex: number,
  isEligible: (item: Item) => boolean,
) {
  if (anchorIndex === NO_HIGHLIGHT) return null;
  return items
    .slice(
      Math.min(anchorIndex, targetIndex),
      Math.max(anchorIndex, targetIndex) + ITEM_INDEX_STEP,
    )
    .filter(isEligible);
}
