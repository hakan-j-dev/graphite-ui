// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Component, Snippet } from "svelte";
import type {
  HTMLAnchorAttributes,
  HTMLAttributes,
  HTMLButtonAttributes,
} from "svelte/elements";
import type { Readable, Writable } from "svelte/store";
import { writable } from "svelte/store";

export type ShellNavigationIcon = Component<{ size?: number }>;
export type HeaderNavProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  children?: Snippet;
};
export type HeaderNavItemProps = Omit<HTMLAnchorAttributes, "children"> & {
  text?: string;
  icon?: ShellNavigationIcon;
  isSelected?: boolean;
  ref?: HTMLAnchorElement | null;
  children?: Snippet;
  iconChildren?: Snippet;
};
export type HeaderNavMenuProps = Omit<
  HTMLAnchorAttributes,
  "children" | "onclose"
> & {
  expanded?: boolean;
  text?: string;
  ref?: HTMLAnchorElement | null;
  children?: Snippet;
  onclose?: (
    event: CustomEvent<{
      trigger: "escape-key" | "outside-click" | "blur";
    }>,
  ) => void;
};
export type HeaderSideNavItemsProps = Omit<
  HTMLAttributes<HTMLUListElement>,
  "children"
> & { hasDivider?: boolean; children?: Snippet };
export type SideNavMenuProps = Omit<HTMLButtonAttributes, "children"> & {
  expanded?: boolean;
  large?: boolean;
  text?: string;
  icon?: ShellNavigationIcon;
  ref?: HTMLButtonElement | null;
  iconChildren?: Snippet;
  badge?: Snippet;
  children?: Snippet;
};
export type SideNavLinkProps = Omit<HTMLAnchorAttributes, "children"> & {
  isSelected?: boolean;
  large?: boolean;
  text?: string;
  icon?: ShellNavigationIcon;
  ref?: HTMLAnchorElement | null;
  iconChildren?: Snippet;
  badge?: Snippet;
  children?: Snippet;
};
export type SideNavMenuItemProps = Omit<HTMLAnchorAttributes, "children"> & {
  isSelected?: boolean;
  large?: boolean;
  text?: string;
  ref?: HTMLAnchorElement | null;
  children?: Snippet;
};
export type CarbonHeaderNavMenuContext = {
  selectedItems: Writable<Record<string, boolean>>;
  menuItems: Writable<readonly HTMLElement[]>;
  updateSelectedItems: (item: { id: string; isSelected: boolean }) => void;
  registerMenuItem: (node: HTMLElement) => void;
  unregisterMenuItem: (node: HTMLElement) => void;
  closeMenu: (trigger?: "escape-key" | "blur") => Promise<void>;
};
export type CarbonSideNavMenuContext = {
  depth: number;
  iconDepth: Readable<number>;
};

export function resolveShellLinkRel(target: string | undefined, rel?: string) {
  if (rel !== undefined) return rel;
  return target === "_blank" ? "noopener noreferrer" : undefined;
}

// 동적으로 재정렬한 뒤에도 화살표는 현재 항목의 화면 순서를 따른다.
export function shellMenuOrder(items: readonly HTMLElement[]) {
  return [...items].sort((a, b) =>
    a === b
      ? 0
      : a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
        ? -1
        : 1,
  );
}

export function createShellNodeRegistry() {
  const items = writable<readonly HTMLElement[]>([]);
  let pending: ((value: readonly HTMLElement[]) => readonly HTMLElement[])[] =
    [];
  let scheduled = false;
  function update(
    operation: (value: readonly HTMLElement[]) => readonly HTMLElement[],
  ) {
    pending.push(operation);
    if (scheduled) return;
    scheduled = true;
    void Promise.resolve().then(() => {
      scheduled = false;
      const operations = pending;
      pending = [];
      items.update((value) =>
        operations.reduce((current, operation) => operation(current), value),
      );
    });
  }
  return {
    items,
    register: (node: HTMLElement) => update((value) => [...value, node]),
    unregister: (node: HTMLElement) =>
      update((value) => value.filter((item) => item !== node)),
  };
}

export function moveShellMenuIndex(
  index: number,
  step: number,
  length: number,
) {
  const NO_ITEM = -1;
  if (length <= 0) return NO_ITEM;
  const next = index + step;
  if (next < 0) return length - 1;
  if (next >= length) return 0;
  return next;
}

export const headerNavItemClasses =
  "cf-header-nav-item type-ui-shell-nav-item relative flex box-border block-full items-center border-2 border-transparent py-0 px-05 bg-background no-underline select-none outline-none [transition:background-color_var(--header-nav-duration),border-color_var(--header-nav-duration),color_var(--header-nav-duration)] [@media(any-hover:hover)]:hover:bg-background-hover [@media(any-hover:hover)]:hover:text-text-primary active:bg-background-active active:text-text-primary focus:border-focus motion-reduce:transition-none in-data-carbon-side-nav:type-heading-compact-01 in-data-carbon-side-nav:justify-between in-data-carbon-side-nav:min-block-size-sm in-data-carbon-side-nav:border-0 in-data-carbon-side-nav:[outline:2px_solid_transparent] in-data-carbon-side-nav:focus:outline-focus in-data-carbon-side-nav:-outline-offset-2 in-data-carbon-side-nav:whitespace-nowrap";
export const headerNavCurrentClasses =
  "after:absolute after:content-[''] after:bg-border-interactive after:block-(--cds-header-nav-current-indicator-size) after:inline-[calc(100%+2*var(--cds-spacing-01))] after:-inset-be-01 after:-inset-s-01 in-data-header-nav-submenu:after:block-[calc(100%+2*var(--cds-spacing-01))] in-data-header-nav-submenu:after:inline-(--cds-header-nav-current-indicator-size) in-data-header-nav-submenu:after:-inset-bs-01 in-data-header-nav-submenu:focus:after:inline-(--cds-header-nav-focus-indicator-size) in-data-header-side-nav-items:after:block-[calc(100%+2*var(--cds-spacing-01))] in-data-header-side-nav-items:after:inline-(--cds-header-nav-current-indicator-size)";
