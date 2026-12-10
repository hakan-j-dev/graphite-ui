import type { Component, Snippet } from "svelte";
import type {
  HTMLAnchorAttributes,
  HTMLAttributes,
  HTMLButtonAttributes,
} from "svelte/elements";
import type { ButtonIconProps } from "../button/Button.svelte";
import { lockBodyScroll } from "../internal/body-scroll-lock.js";

export type ActionSheetCloseTrigger =
  | "escape-key"
  | "outside-click"
  | "cancel-button"
  | "item-select"
  | "programmatic";

export type ActionSheetProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onclose" | "oncancel" | "ontransitionend"
> & {
  open?: boolean;
  ref?: HTMLDivElement | null;
  description?: string;
  cancelText?: string;
  hideCancelButton?: boolean;
  preventCloseOnClickOutside?: boolean;
  nativeSurface?: boolean;
  selectorPrimaryFocus?: string | null;
  returnFocus?: HTMLElement | null;
  onopen?: (event: CustomEvent<null>) => void;
  onclose?: (event: CustomEvent<{ trigger: ActionSheetCloseTrigger }>) => void;
  oncancel?: (event: CustomEvent<null>) => void;
  ontransitionend?: (event: CustomEvent<{ open: boolean }>) => void;
  containerClass?: string;
  header?: Snippet;
  children?: Snippet;
};

export type ActionSheetHeaderProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  description?: string;
  titleClass?: string;
  descriptionClass?: string;
  children?: Snippet;
};

export type ActionSheetItemKind = "default" | "danger";
type ActionSheetItemElement = HTMLButtonElement | HTMLAnchorElement;

export type ActionSheetItemProps = Omit<
  HTMLButtonAttributes & HTMLAnchorAttributes,
  "children" | "onclick" | "type"
> & {
  type?: HTMLAnchorAttributes["type"];
  kind?: ActionSheetItemKind;
  icon?: Component<ButtonIconProps>;
  closeOnSelect?: boolean;
  ref?: ActionSheetItemElement | null;
  onclick?: (
    event: MouseEvent & { currentTarget: EventTarget & ActionSheetItemElement },
  ) => void;
  children?: Snippet;
};

export type ActionSheetHeading = { title?: string; description?: string };
export type ActionSheetContext = {
  selectItem: () => void;
  headingIds?: ActionSheetHeading;
  registerHeading?: (heading: ActionSheetHeading) => void;
};
export const actionSheetContextKey = Symbol("graphite:ActionSheet");

export const actionSheetFocusClasses =
  "focus:outline-none focus:shadow-[inset_0_0_0_2px_var(--cds-focus)] forced-colors:focus:outline-2 forced-colors:focus:outline-solid forced-colors:focus:outline-[Highlight] forced-colors:focus:-outline-offset-2";

const actionSelector = "[data-action-sheet-item], [data-action-sheet-cancel]";
const controlSelector =
  'a[href], area[href], button, input:not([type="hidden"]), select, textarea, iframe, summary, [tabindex], [contenteditable="true"]';
const activeSheets: HTMLDivElement[] = [];

export function trackActionSheet(root: HTMLDivElement) {
  const release = lockBodyScroll();
  activeSheets.push(root);
  return () => {
    const index = activeSheets.indexOf(root);
    if (index >= 0) activeSheets.splice(index, 1);
    release();
  };
}

export function isTopActionSheet(root: HTMLDivElement) {
  return activeSheets.at(-1) === root;
}

export function canFocusActionSheetControl(
  node: HTMLElement | null | undefined,
) {
  return Boolean(
    node?.isConnected &&
    !node.closest('[inert], [aria-hidden="true"]') &&
    !node.matches(':disabled, [aria-disabled="true"]') &&
    node.getClientRects().length &&
    getComputedStyle(node).visibility === "visible",
  );
}

export function focusActionSheet(
  surface: HTMLElement,
  fallback: HTMLElement | null,
  selector: string | null,
) {
  if (selector === null) return;
  const target = Array.from(
    surface.querySelectorAll<HTMLElement>(selector),
  ).find(canFocusActionSheetControl);
  const firstAction =
    target ??
    Array.from(surface.querySelectorAll<HTMLElement>(actionSelector)).find(
      canFocusActionSheetControl,
    );
  (firstAction ?? fallback)?.focus();
}

function cycle(controls: HTMLElement[], backwards: boolean) {
  const index = controls.findIndex((node) => node === document.activeElement);
  if (index < 0) return backwards ? controls.at(-1) : controls[0];
  const step = backwards ? -1 : 1;
  return controls[(index + step + controls.length) % controls.length];
}

export function navigateActionSheet(
  surface: HTMLElement,
  fallback: HTMLElement | null,
  event: KeyboardEvent,
) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "Tab") {
    const controls = Array.from(
      surface.querySelectorAll<HTMLElement>(controlSelector),
    )
      .filter((node) => node.tabIndex >= 0 && canFocusActionSheetControl(node))
      .sort((left, right) => {
        const last = Number.POSITIVE_INFINITY;
        const leftOrder = left.tabIndex || last;
        const rightOrder = right.tabIndex || last;
        return leftOrder === rightOrder ? 0 : leftOrder - rightOrder;
      });
    event.preventDefault();
    (cycle(controls, event.shiftKey) ?? fallback)?.focus();
    return;
  }

  if (
    !(event.target instanceof Element) ||
    !surface.contains(event.target) ||
    !event.target.closest(actionSelector) ||
    !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)
  )
    return;
  const controls = Array.from(
    surface.querySelectorAll<HTMLElement>(actionSelector),
  ).filter(canFocusActionSheetControl);
  const target =
    event.key === "Home"
      ? controls[0]
      : event.key === "End"
        ? controls.at(-1)
        : cycle(controls, event.key === "ArrowUp");
  event.preventDefault();
  target?.focus();
}
