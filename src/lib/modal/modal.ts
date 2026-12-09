// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 원본 Modal과 ComposedModal은 같은 표면·포커스·수명 처리를 공유한다.
import type { Component, Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { Writable } from "svelte/store";
import type { ButtonIconProps } from "../button/Button.svelte";
import { lockBodyScroll } from "../internal/body-scroll-lock.js";

export type ModalSize = "xs" | "sm" | "md" | "lg";
export type ModalCloseTrigger =
  "escape-key" | "outside-click" | "close-button" | "programmatic";
export type ModalCloseEvent = CustomEvent<{ trigger: ModalCloseTrigger }>;
export type ModalSecondaryButton = {
  text: string;
  kind?: string;
  disabled?: boolean;
  loading?: boolean;
  loadingDescription?: string;
};
export type ModalLifecycleProps = {
  onopen?: (event: CustomEvent<null>) => void;
  onclose?: (event: ModalCloseEvent) => void;
  onsubmit?: (event: CustomEvent<null>) => void;
  onclickbuttonprimary?: (event: CustomEvent<null>) => void;
  ontransitionend?: (event: CustomEvent<{ open: boolean }>) => void;
};
export type ModalServiceOptions = {
  nativeSurface?: boolean;
  closeDisabled?: boolean;
  busy?: boolean;
  automaticScrolling?: boolean;
  retainButtonLabelWhileLoading?: boolean;
  secondaryButtonDisabled?: boolean;
  returnFocusSelector?: string;
  returnFocus?: () => HTMLElement | null;
  onafterclose?: () => void;
};
export type ComposedModalProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onclose" | "onopen" | "onsubmit" | "ontransitionend"
> &
  ModalLifecycleProps & {
    size?: ModalSize;
    open?: boolean;
    danger?: boolean;
    alert?: boolean;
    fullWidth?: boolean;
    preventCloseOnClickOutside?: boolean;
    containerClass?: string;
    selectorPrimaryFocus?: string | null;
    ref?: HTMLDivElement | null;
    children?: Snippet;
    decorator?: Snippet;
    slug?: Snippet;
  };
export type ModalProps<Icon = Component<ButtonIconProps>> = ComposedModalProps &
  ModalServiceOptions & {
    passiveModal?: boolean;
    modalHeading?: string;
    modalLabel?: string;
    modalAriaLabel?: string;
    iconDescription?: string;
    hasForm?: boolean;
    formId?: string;
    hasScrollingContent?: boolean;
    primaryButtonText?: string;
    primaryButtonDisabled?: boolean;
    primaryButtonLoading?: boolean;
    primaryButtonLoadingDescription?: string;
    primaryButtonIcon?: Icon;
    shouldSubmitOnEnter?: boolean;
    secondaryButtonText?: string;
    secondaryButtonLoading?: boolean;
    secondaryButtonLoadingDescription?: string;
    secondaryButtons?: readonly ModalSecondaryButton[];
    hideCloseButton?: boolean;
    heading?: Snippet;
    label?: Snippet;
    onclickbuttonsecondary?: (event: CustomEvent<{ text: string }>) => void;
  };
export type CarbonModalContext = Record<string, never>;
export type CarbonComposedModalContext = {
  closeModal: () => void;
  submit: () => void;
  updateLabel: (value: string | undefined) => void;
  updateTitle: (value: string | undefined) => void;
  labelId: string;
  titleId: string;
  label: Writable<string | undefined>;
  title: Writable<string | undefined>;
  bodyId: Writable<string | undefined>;
  setBodyId: (value: string | undefined) => void;
  defaultBodyId: string;
};
export type ModalContext = CarbonComposedModalContext & {
  readonly size: ModalSize | undefined;
  readonly fullWidth: boolean;
  readonly standalone: boolean;
  readonly accessibleName: string | undefined;
  readonly closeDisabled: boolean;
  readonly automaticScrolling: boolean;
  readonly decorator: Snippet | undefined;
  readonly slug: Snippet | undefined;
};
export const modalContextKey = "carbon:ComposedModal";

export const modalWidths: Record<ModalSize, string> = {
  xs: "md:inline-[48%] lg:inline-[32%] xlg:inline-[24%] lg:max-block-[48dvh]",
  sm: "md:inline-[60%] lg:inline-[42%] xlg:inline-[36%] lg:max-block-[72dvh]",
  md: "md:inline-[84%] lg:inline-[60%] xlg:inline-[48%] lg:max-block-[84dvh]",
  lg: "md:inline-[96%] lg:inline-[84%] xlg:inline-[72%] lg:max-block-[96dvh]",
};
export const modalFooterButtonClasses =
  "[&.cf-button]:block-10 [&.cf-button]:pt-[calc(var(--cds-spacing-05)-2px)] [&.cf-button]:pb-07";
export const modalCloseClasses =
  "cf-modal__close absolute inset-bs-0 inset-e-0 flex items-center justify-center inline-09 block-09 p-04 border-2 border-transparent [background:transparent] text-icon-primary cursor-pointer [transition:background-color_var(--modal-control-duration)_var(--modal-control-easing)] [@media(any-hover:hover)]:enabled:hover:bg-layer-hover focus:border-focus focus:outline-none disabled:cursor-not-allowed disabled:text-icon-disabled motion-reduce:[transition:none] forced-colors:focus:outline-current";

const activeModals: HTMLElement[] = [];
const LAST_MODAL_INDEX = -1;
const BEFORE_FIRST_CONTROL = -1;
const rootLocks = new Set<symbol>();
let rootOverflow = "";

export function trackOpenModal(root: HTMLElement, lockRoot: boolean) {
  const token = Symbol();
  const releaseBody = lockBodyScroll();
  if (lockRoot) {
    if (!rootLocks.size) rootOverflow = document.documentElement.style.overflow;
    rootLocks.add(token);
    document.documentElement.style.overflow = "hidden";
  }
  activeModals.push(root);
  return () => {
    const index = activeModals.indexOf(root);
    if (index >= 0) activeModals.splice(index, 1);
    releaseBody();
    if (rootLocks.delete(token) && !rootLocks.size)
      document.documentElement.style.overflow = rootOverflow;
  };
}
export function isTopModal(root: HTMLElement) {
  return activeModals.at(LAST_MODAL_INDEX) === root;
}
export function canFocusModalControl(node: HTMLElement | null) {
  return Boolean(
    node?.isConnected &&
    !node.closest('[inert], [aria-hidden="true"]') &&
    !node.matches(':disabled, [aria-disabled="true"]') &&
    node.getClientRects().length &&
    getComputedStyle(node).visibility !== "hidden",
  );
}
export function trapModalFocus(
  container: HTMLElement,
  event: KeyboardEvent,
  nativeSurface: boolean,
) {
  const controls = Array.from(
    container.querySelectorAll<HTMLElement>(
      nativeSurface
        ? 'a[href], button, input:not([type="hidden"]), textarea, select, summary, iframe, [contenteditable="true"], [tabindex]'
        : 'a[href], area[href], input:not([type="hidden"]), button, select, textarea, iframe, object, embed, [tabindex], [contenteditable="true"]',
    ),
  ).filter((node) => node.tabIndex >= 0 && canFocusModalControl(node));
  if (nativeSurface) {
    const index = controls.indexOf(document.activeElement as HTMLElement);
    if (!controls.length) {
      event.preventDefault();
      container.querySelector<HTMLElement>("[data-modal-body]")?.focus();
    } else if (event.shiftKey && index <= 0) {
      event.preventDefault();
      controls[controls.length - 1].focus();
    } else if (
      !event.shiftKey &&
      (index < 0 || index === controls.length - 1)
    ) {
      event.preventDefault();
      controls[0].focus();
    }
    return;
  }
  if (controls.length) {
    let index = controls.indexOf(document.activeElement as HTMLElement);
    if (index < 0)
      index = event.shiftKey ? controls.length : BEFORE_FIRST_CONTROL;
    index =
      (index + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
    controls[index].focus();
  }
  event.preventDefault();
}
export function initialModalFocus(
  container: HTMLElement,
  selector: string | null,
  danger: boolean,
  standalone: boolean,
  nativeSurface: boolean,
  hasForm: boolean,
) {
  if (selector === null && !nativeSurface) return;
  const enabled = nativeSurface ? ":not(:disabled)" : "";
  const secondary = container.querySelector<HTMLElement>(
    nativeSurface
      ? `[data-modal-secondary]${enabled}`
      : `[data-button-kind="secondary"]${enabled}`,
  );
  const primary = container.querySelector<HTMLElement>(
    standalone
      ? `[data-modal-primary]${enabled}`
      : `[data-button-kind="primary"]${enabled}`,
  );
  const target =
    (selector !== null && container.querySelector<HTMLElement>(selector)) ||
    ((!nativeSurface || hasForm) &&
      container.querySelector<HTMLElement>(
        nativeSurface
          ? 'input:not(:disabled):not([type="hidden"]), textarea:not(:disabled), select:not(:disabled), [role="radio"]:not([aria-disabled="true"])'
          : 'input:not([type="hidden"]):not(:disabled):not([tabindex="-1"]), textarea:not(:disabled):not([tabindex="-1"]), select:not(:disabled):not([tabindex="-1"])',
      )) ||
    (danger ? secondary : primary) ||
    (standalone ? primary : null) ||
    container.querySelector<HTMLElement>(`[data-modal-close]${enabled}`);
  target?.focus({ preventScroll: true });
}

const KEYBOARD_SCROLL_DIVISOR = 10;
export function scrollModalBody(body: HTMLElement, event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey || event.metaKey) return false;
  if (
    event.target instanceof Element &&
    event.target !== body &&
    event.target.closest(
      'input, textarea, select, [role="radio"], [role="combobox"], [contenteditable="true"]',
    )
  )
    return false;
  const step = body.clientHeight / KEYBOARD_SCROLL_DIVISOR;
  if (event.key === "ArrowDown") body.scrollBy({ top: step });
  else if (event.key === "ArrowUp") body.scrollBy({ top: -step });
  else if (event.key === "PageDown") body.scrollBy({ top: body.clientHeight });
  else if (event.key === "PageUp") body.scrollBy({ top: -body.clientHeight });
  else if (event.key === "Home") body.scrollTo({ top: 0 });
  else if (event.key === "End") body.scrollTo({ top: body.scrollHeight });
  else return false;
  event.preventDefault();
  return true;
}

type ScrollBodyOptions = {
  scrolling: boolean;
  automatic: boolean;
  tabindex?: number | string | null;
  measure: (scrolling: boolean, fade: boolean) => void;
};
export function modalScrollBody(
  node: HTMLDivElement,
  initial: ScrollBodyOptions,
) {
  let options = initial;
  let frame: number | undefined;
  const OVERFLOW_TOLERANCE_PX = 2;
  const FADE_MIN_CONTENT_HEIGHT_PX = 300;
  function measure() {
    frame = undefined;
    const overflow =
      node.scrollHeight > node.clientHeight + OVERFLOW_TOLERANCE_PX;
    options.measure(
      options.automatic ? overflow : options.scrolling,
      options.automatic
        ? overflow && node.clientHeight > FADE_MIN_CONTENT_HEIGHT_PX
        : options.scrolling,
    );
  }
  function schedule() {
    if (frame === undefined) frame = requestAnimationFrame(measure);
  }
  function setTabStop() {
    const value =
      options.tabindex ??
      (options.scrolling ? "0" : options.automatic ? "-1" : null);
    if (value === null) node.removeAttribute("tabindex");
    else if (node.getAttribute("tabindex") !== String(value))
      node.setAttribute("tabindex", String(value));
  }
  function focusIn(event: FocusEvent) {
    if (!(event.target instanceof HTMLElement)) return;
    if (node.scrollHeight <= node.clientHeight) return;
    const item = event.target.getBoundingClientRect();
    const bounds = node.getBoundingClientRect();
    if (item.top < bounds.top) node.scrollTop -= bounds.top - item.top;
    else if (item.bottom > bounds.bottom)
      node.scrollTop += item.bottom - bounds.bottom;
  }
  function keydown(event: KeyboardEvent) {
    if (options.scrolling && event.target === node)
      scrollModalBody(node, event);
  }
  const resize = new ResizeObserver(schedule);
  const mutations = new MutationObserver(() => {
    resize.disconnect();
    resize.observe(node);
    for (const child of node.children) resize.observe(child);
    schedule();
  });
  resize.observe(node);
  for (const child of node.children) resize.observe(child);
  mutations.observe(node, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  node.addEventListener("focusin", focusIn);
  node.addEventListener("keydown", keydown);
  setTabStop();
  schedule();
  return {
    update(next: ScrollBodyOptions) {
      options = next;
      setTabStop();
      schedule();
    },
    destroy() {
      resize.disconnect();
      mutations.disconnect();
      node.removeEventListener("focusin", focusIn);
      node.removeEventListener("keydown", keydown);
      if (frame !== undefined) cancelAnimationFrame(frame);
    },
  };
}
