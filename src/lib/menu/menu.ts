import type { Component, Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { derived, writable, type Readable, type Writable } from "svelte/store";
import type { FloatingPortalProps } from "../portal/FloatingPortal.svelte";

export type MenuSize = "xs" | "sm" | "md" | "lg";
export type MenuCloseTrigger = "escape-key" | "outside-click" | "select";
export type MenuProps = Omit<
  HTMLAttributes<HTMLUListElement>,
  "children" | "onopen" | "onclose"
> &
  Pick<
    FloatingPortalProps,
    | "direction"
    | "open"
    | "gapTop"
    | "gapBottom"
    | "horizontalGapLeft"
    | "horizontalGapRight"
    | "verticalAlignOffsetLeft"
    | "verticalAlignOffsetRight"
    | "zIndex"
    | "intrinsicWidth"
    | "intrinsicAlign"
    | "target"
  > & {
    anchor?: HTMLElement | null;
    labelText?: string;
    size?: MenuSize;
    maxHeight?: number | string;
    ref?: HTMLUListElement | null;
    children?: Snippet;
    onopen?: (event: CustomEvent<HTMLElement | null>) => void;
    onclose?: (event: CustomEvent<{ trigger: MenuCloseTrigger }>) => void;
  };
export type MenuItemProps = Omit<
  HTMLAttributes<HTMLLIElement>,
  "id" | "children" | "onclick"
> & {
  kind?: "default" | "danger";
  disabled?: boolean;
  icon?: Component;
  labelText?: string;
  shortcutText?: string | Snippet;
  selected?: boolean;
  selectable?: boolean;
  id?: string;
  ref?: HTMLLIElement | null;
  children?: Snippet;
  labelChildren?: Snippet;
  shortcutChildren?: Snippet;
  onclick?: (event: CustomEvent<MouseEvent | KeyboardEvent>) => void;
};
export type MenuContext = {
  close: (trigger: MenuCloseTrigger) => void;
  registerIndented: (id: string) => void;
  unregisterIndented: (id: string) => void;
  hasIndentedItems: Readable<boolean>;
  registerIcon: (id: string) => void;
  unregisterIcon: (id: string) => void;
  hasIconItems: Readable<boolean>;
  readonly size: MenuSize;
};
export type MenuGroupContext = {
  currentIds: Writable<readonly string[]>;
  addOption: (item: { id: string }) => void;
  toggleOption: (item: { id: string }) => void;
};
export type MenuRadioContext = {
  currentId: Writable<string>;
  addOption: (item: { id: string }) => void;
  setOption: (item: { id: string }) => void;
};
export const menuHeights = {
  xs: "block-size-xs",
  sm: "block-size-sm",
  md: "block-size-md",
  lg: "block-size-lg",
};
export const menuButtonSizes = {
  xs: "small",
  sm: "small",
  md: "field",
  lg: "default",
} as const;
export const menuFocus =
  "outline-none focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2";
export const menuSurface =
  "cf-menu m-0 list-none bg-layer py-02 min-inline-(--cds-menu-min-inline-size) max-inline-(--cds-menu-max-inline-size) shadow-(--cds-menu-shadow) overflow-y-auto";
export function createMenuColumn() {
  const ids = writable<ReadonlySet<string>>(new Set());
  return {
    hasAny: derived(ids, (items) => items.size > 0),
    register(id: string) {
      ids.update((items) => (items.has(id) ? items : new Set([...items, id])));
    },
    unregister(id: string) {
      ids.update((items) => {
        if (!items.has(id)) return items;
        return new Set([...items].filter((item) => item !== id));
      });
    },
  };
}
export function focusMenuItem(node: HTMLElement) {
  node.focus({ preventScroll: true });
  const menu = node.closest<HTMLElement>('[role="menu"]');
  if (!menu || menu.scrollHeight <= menu.clientHeight) return;
  const row = node.getBoundingClientRect();
  const bounds = menu.getBoundingClientRect();
  if (row.top < bounds.top) menu.scrollTop -= bounds.top - row.top;
  else if (row.bottom > bounds.bottom)
    menu.scrollTop += row.bottom - bounds.bottom;
}
export function menuItems(node: HTMLElement | null) {
  return Array.from(
    node?.querySelectorAll<HTMLElement>(
      '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]',
    ) ?? [],
  ).filter(
    (item) =>
      item.getAttribute("aria-disabled") !== "true" &&
      item.closest('[role="menu"]') === node,
  );
}

export function listenForMenuDismissal(
  document: Document,
  dismiss: (restoreAnchor: boolean) => void,
) {
  let tabTimer: ReturnType<typeof setTimeout> | undefined;
  function keydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      clearTimeout(tabTimer);
      event.preventDefault();
      dismiss(true);
    } else if (event.key === "Tab") {
      // 브라우저가 현재 항목에서 순차 이동을 마친 뒤 포털을 제거한다.
      clearTimeout(tabTimer);
      tabTimer = setTimeout(() => dismiss(false));
    }
  }
  document.addEventListener("keydown", keydown);
  return () => {
    clearTimeout(tabTimer);
    document.removeEventListener("keydown", keydown);
  };
}
const TYPEAHEAD_RESET_MS = 500;
export function createMenuTypeahead() {
  let query = "";
  let timeout: ReturnType<typeof setTimeout> | undefined;
  return {
    find(items: readonly HTMLElement[], current: number, character: string) {
      query += character.toLowerCase();
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        query = "";
      }, TYPEAHEAD_RESET_MS);
      for (let offset = 0; offset < items.length; offset++) {
        const index = (Math.max(current + 1, 0) + offset) % items.length;
        const label =
          items[index].getAttribute("aria-label") ??
          items[index].querySelector("[data-menu-label]")?.textContent ??
          items[index].textContent ??
          "";
        if (
          items[index].getAttribute("aria-disabled") === "true" ||
          items[index].hasAttribute("disabled")
        )
          continue;
        if (label.trim().toLowerCase().startsWith(query)) return index;
      }
      return current;
    },
    clear() {
      clearTimeout(timeout);
      query = "";
    },
  };
}
export function isMenuTypeahead(event: KeyboardEvent) {
  return (
    event.key.length === 1 &&
    event.key !== " " &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey
  );
}
export const SUBMENU_HOVER_DELAY_MS = 150;
