// Copyright IBM Corp. 2016, 2026. Apache-2.0.
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";

export type SideNavItemsProps = { children?: Snippet };
export type SideNavDividerProps = HTMLAttributes<HTMLLIElement>;

export type SideNavProps = Omit<
  HTMLAttributes<HTMLElement>,
  "children" | "onresize" | "onopen" | "onclose"
> & {
  fixed?: boolean;
  rail?: boolean;
  ariaLabel?: string;
  isOpen?: boolean;
  expansionBreakpoint?: number;
  theme?: "classic";
  border?: boolean;
  activeItemScrollBlock?: ScrollLogicalPosition;
  resizable?: boolean;
  width?: number;
  minWidth?: number;
  maxWidth?: number;
  resizeHandleLabel?: string;
  children?: Snippet;
  onopen?: (event: CustomEvent<null>) => void;
  onclose?: (event: CustomEvent<null>) => void;
  onclickoverlay?: (event: CustomEvent<null>) => void;
  onresize?: (event: CustomEvent<{ width: number }>) => void;
};

// 고정 원본의 tabbable 선택자와 이동 순서를 유지한다.
export function trapSideNavFocus(container: HTMLElement, event: KeyboardEvent) {
  const controls = Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], area[href], input:not([disabled]):not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), iframe, object, embed, *[tabindex]:not([tabindex="-1"]):not([disabled]), *[contenteditable=true]',
    ),
  ).filter((node) => {
    if (typeof node.checkVisibility === "function")
      return node.checkVisibility({
        visibilityProperty: true,
        checkVisibilityCSS: true,
      });
    if (
      node.offsetParent !== null &&
      node.offsetWidth === 0 &&
      node.offsetHeight === 0
    )
      return false;
    const style = getComputedStyle(node);
    return style.visibility !== "hidden" && style.display !== "none";
  });
  if (!controls.length) {
    event.preventDefault();
    return;
  }
  const NOT_FOCUSED = -1;
  let index = controls.indexOf(document.activeElement as HTMLElement);
  if (index === NOT_FOCUSED)
    index = event.shiftKey ? controls.length : NOT_FOCUSED;
  index += event.shiftKey ? -1 : 1;
  index = (index + controls.length) % controls.length;
  controls[index].focus();
  event.preventDefault();
}

// Svelte 원본의 style directive가 소유한 두 값은 호출자 style 뒤에 적용한다.
export function sideNavStyle(
  style: string | null | undefined,
  width: number | undefined,
  hidden: boolean,
) {
  const parts: string[] = [];
  let declaration = "";
  let quote = "";
  let parentheses = 0;
  const append = () => {
    const property = declaration.slice(0, declaration.indexOf(":")).trim();
    const name = property.startsWith("--") ? property : property.toLowerCase();
    if (
      declaration.trim() &&
      !["visibility", "--ccs-side-nav-width"].includes(name)
    )
      parts.push(declaration.trim());
    declaration = "";
  };
  const input = (style ?? "").replaceAll(/\/\*.*?\*\//g, "");
  let comment = false;
  for (let index = 0; index < input.length; index++) {
    const character = input[index];
    if (comment) {
      declaration += character;
      if (character === "/" && input[index - 1] === "*") comment = false;
      continue;
    }
    if (!quote && character === "/" && input[index + 1] === "*") {
      comment = true;
      declaration += character;
      continue;
    }
    if (quote) {
      if (character === quote) quote = "";
    } else if (character === '"' || character === "'") quote = character;
    else if (character === "(") parentheses++;
    else if (character === ")") parentheses--;
    else if (character === ";" && !parentheses) {
      append();
      continue;
    }
    declaration += character;
  }
  append();
  if (width !== undefined) parts.push(`--ccs-side-nav-width:${width}px`);
  if (hidden) parts.push("visibility:hidden");
  return parts.join(";") + ";";
}
