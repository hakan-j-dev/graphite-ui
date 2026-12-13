import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { Readable, Writable } from "svelte/store";

// Svelte 원본의 넘침 버튼은 보이는 너비의 3/4만큼 스크롤한다.
const SCROLL_PAGE_RATIO = 0.75;
const FORWARD = 1;
const BACKWARD = -1;
const NO_TAB_INDEX = -1;

export type TabsSize = "sm" | "md" | "lg" | "xl";
export type TabRegistration = {
  id: string;
  label: string;
  disabled: boolean;
  hasSecondaryLabel: boolean;
};
export type TabState = TabRegistration & { index: number };
export type TabPanelState = { id: string; index: number };
export type TabsProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onchange"
> & {
  selected?: number;
  selectedId?: string;
  activation?: "automatic" | "manual";
  type?: "default" | "container";
  autoWidth?: boolean;
  dismissible?: boolean;
  fullWidth?: boolean;
  iconOnly?: boolean;
  iconSize?: "default" | "lg";
  size?: TabsSize;
  children?: Snippet;
  content?: Snippet;
  onchange?: (event: CustomEvent<number>) => void;
  ondismiss?: (event: CustomEvent<TabState>) => void;
};
export type TabsVerticalProps = Omit<
  TabsProps,
  | "type"
  | "autoWidth"
  | "dismissible"
  | "fullWidth"
  | "iconOnly"
  | "iconSize"
  | "ondismiss"
>;
export type CarbonTabsContext = {
  tabs: Writable<readonly TabState[]>;
  tabsById: Readable<Record<string, TabState>>;
  contentById: Readable<Record<string, TabPanelState>>;
  contentByIndex: Readable<Record<number, string>>;
  selectedTab: Writable<string | undefined>;
  selectedContent: Writable<string | undefined>;
  activeTooltip: Writable<string | null>;
  iconOnly: Writable<boolean>;
  useAutoWidth: Writable<boolean>;
  useFullWidth: Writable<boolean>;
  useDismissible: Writable<boolean>;
  hasSecondaryLabel: Readable<boolean>;
  add(data: TabRegistration): void;
  remove(id: string): void;
  addContent(data: { id: string }): void;
  removeContent(id: string): void;
  update(id: string): void;
  dismiss(id: string): Promise<void>;
};
export type TabsContext = Omit<
  CarbonTabsContext,
  "add" | "remove" | "addContent" | "removeContent"
> & {
  add(data: TabRegistration, registration?: symbol): void;
  remove(id: string, registration?: symbol): void;
  addContent(data: { id: string }, registration?: symbol): void;
  removeContent(id: string, registration?: symbol): void;
  readonly vertical: boolean;
  readonly contained: boolean;
  readonly size: TabsSize | undefined;
  readonly largeIcon: boolean;
};
export const tabsContext = "carbon:Tabs";
export type PageHeaderTabsContext = {
  registerTabs(context: CarbonTabsContext):
    | {
        setType(type: "default" | "container"): void;
        getBody(): HTMLElement | null;
      }
    | undefined;
};

export function batchTabsUpdates<T>(
  store: Writable<readonly T[]>,
  finalize = (items: readonly T[]) => items,
) {
  let pending: ((items: readonly T[]) => readonly T[])[] = [];
  let scheduled = false;
  return (operation: (items: readonly T[]) => readonly T[]) => {
    pending.push(operation);
    if (scheduled) return;
    scheduled = true;
    void Promise.resolve().then(() => {
      scheduled = false;
      const operations = pending;
      pending = [];
      store.update((items) =>
        finalize(operations.reduce((value, next) => next(value), items)),
      );
    });
  };
}

// 한 배치에서 ID를 서로 교환해도 같은 컴포넌트의 등록을 갱신한다.
const tabRegistrations = new WeakMap<object, symbol>();

function matchesRegistration(
  item: { id: string },
  id: string,
  registration?: symbol,
) {
  return registration === undefined
    ? item.id === id
    : tabRegistrations.get(item) === registration;
}

export function registerTabItem<T extends { id: string; index: number }>(
  items: readonly T[],
  data: Omit<T, "index">,
  registration?: symbol,
) {
  const existing = items.find((item) =>
    matchesRegistration(item, data.id, registration),
  );
  const next = {
    ...existing,
    ...data,
    index: existing?.index ?? items.length,
  } as T;
  const key = registration ?? (existing && tabRegistrations.get(existing));
  if (key !== undefined) tabRegistrations.set(next, key);
  return existing
    ? items.map((item) => (item === existing ? next : item))
    : [...items, next];
}

export function removeTabItem<T extends { id: string }>(
  items: readonly T[],
  id: string,
  registration?: symbol,
) {
  return items.filter((item) => !matchesRegistration(item, id, registration));
}

export function syncTabsOrder<T extends { id: string; index: number }>(
  root: HTMLElement | null | undefined,
  selector: string,
  items: readonly T[],
) {
  const map = new Map(items.map((item) => [item.id, item]));
  const ordered = [...(root?.querySelectorAll<HTMLElement>(selector) ?? [])]
    .map((element) => map.get(element.id))
    .filter((item) => item !== undefined);
  // DOM 속성 변경 직후에는 자식 등록이 아직 이전 ID를 가질 수 있다.
  const next = ordered.length === items.length ? ordered : items;
  return next.every(
    (item, index) => item === items[index] && item.index === index,
  )
    ? items
    : next.map((item, index) => {
        if (item.index === index) return item;
        const reordered = { ...item, index };
        const registration = tabRegistrations.get(item);
        if (registration !== undefined)
          tabRegistrations.set(reordered, registration);
        return reordered;
      });
}

export function resolveTabSelection(
  items: readonly TabState[],
  selectedId: string | undefined,
  currentIndex: number,
) {
  const found =
    selectedId === undefined
      ? currentIndex
      : items.findIndex((tab) => tab.id === selectedId);
  const requested =
    selectedId !== undefined && found < 0
      ? Math.min(Math.max(currentIndex, 0), items.length - 1)
      : found;
  const tab = items[requested];
  const index =
    tab && !tab.disabled
      ? requested
      : items.findIndex((item) => !item.disabled);
  if (index === NO_TAB_INDEX) return undefined;
  return { id: items[index].id, index };
}
export function resolveTabsSize(
  size: TabsSize | undefined,
  contained: boolean,
) {
  return size === "xl" && !contained ? "lg" : size;
}

/** 수평 스크롤은 RTL의 음수 scrollLeft를 논리 시작점 기준 거리로 바꾼다. */
export function tabsScrollState(node: HTMLElement, epsilon = 0) {
  const rtl = getComputedStyle(node).direction === "rtl";
  const offset = rtl ? -node.scrollLeft : node.scrollLeft;
  return {
    backward: offset > 0,
    forward: Math.ceil(offset + node.clientWidth) + epsilon < node.scrollWidth,
  };
}
export function scrollTabs(node: HTMLElement | null, direction: number) {
  if (!node) return;
  const rtl = getComputedStyle(node).direction === "rtl";
  node.scrollBy({
    left:
      direction *
      node.clientWidth *
      SCROLL_PAGE_RATIO *
      (rtl ? BACKWARD : FORWARD),
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
export function scrollTabIntoView(
  node: HTMLElement | null,
  tab: HTMLElement | undefined,
) {
  if (!node || !tab) return;
  if (node.querySelector("[role=tab]") === tab) {
    // RTL의 시작점에서 버튼 너비 변경과 반올림으로 1px이 남지 않게 한다.
    node.scrollLeft = 0;
    return;
  }
  const margin = 48;
  const container = node.getBoundingClientRect();
  const target = tab.getBoundingClientRect();
  const left = target.left - (container.left + margin);
  const right = target.right - (container.right - margin);
  if (left < 0) node.scrollLeft += left;
  else if (right > 0) node.scrollLeft += right;
}
export function nextTabIndex(
  node: HTMLElement,
  event: KeyboardEvent,
  current: number,
  vertical: boolean,
) {
  const target = event.target;
  if (
    !(target instanceof Element) ||
    (target !== node && !target.closest("[role=tab]"))
  )
    return NO_TAB_INDEX;
  const items = [...node.querySelectorAll<HTMLElement>("[role=tab]")];
  if (!items.length) return NO_TAB_INDEX;
  const rtl = !vertical && getComputedStyle(node).direction === "rtl";
  const nextKey = vertical ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight";
  const previousKey = vertical ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft";
  const edge = event.key === "Home" || event.key === "End";
  const direction =
    event.key === nextKey || event.key === "Home"
      ? FORWARD
      : event.key === previousKey || event.key === "End"
        ? BACKWARD
        : 0;
  if (!direction) return NO_TAB_INDEX;
  let index = edge ? (direction > 0 ? NO_TAB_INDEX : items.length) : current;
  for (let attempt = 0; attempt < items.length; attempt++) {
    index = (index + direction + items.length) % items.length;
    if (
      !items[index].hasAttribute("disabled") &&
      items[index].getAttribute("aria-disabled") !== "true"
    )
      return index;
  }
  return NO_TAB_INDEX;
}

export const tabsFocus =
  "focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 active:outline-2 active:outline-solid active:outline-focus active:-outline-offset-2 [@media_screen_and_(prefers-contrast)]:focus:outline-dotted [@media_screen_and_(prefers-contrast)]:active:outline-dotted";
export const tabsMotion =
  "[transition:color_var(--tabs-duration)_var(--tabs-easing),border-color_var(--tabs-duration)_var(--tabs-easing),box-shadow_var(--tabs-duration)_var(--tabs-easing),outline_var(--tabs-duration)_var(--tabs-easing)] motion-reduce:transition-none";
export const tabsSizes: Record<TabsSize, string> = {
  sm: "block-size-sm",
  md: "block-size-md",
  lg: "block-size-lg",
  xl: "block-size-xl",
};
