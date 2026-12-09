import { getContext, setContext } from "svelte";

export type ShellHref = string;
type HrefTarget =
  | { kind: "https"; value: string }
  | { kind: "http"; value: string }
  | { kind: "fragment"; value: string }
  | { kind: "internal"; value: string };

// 라우터가 만든 내부 주소, 외부 주소와 문서 내 이동을 그대로 전달한다.
export function splitShellHref(href: ShellHref): HrefTarget {
  if (href.startsWith("https://"))
    return { kind: "https", value: href.slice("https://".length) };
  if (href.startsWith("http://"))
    return { kind: "http", value: href.slice("http://".length) };
  if (href.startsWith("#"))
    return { kind: "fragment", value: href.slice("#".length) };
  return {
    kind: "internal",
    value: href,
  };
}
type AppShellContext = {
  sideNavOpen: () => boolean;
  sideNavPersistent: () => boolean;
};
type NavigationContext = { expanded: () => boolean };
const appShellKey = Symbol("carbon-app-shell-layout");
const navigationKey = Symbol("carbon-side-navigation");

export const createAppShellContext = (value: AppShellContext) =>
  setContext(appShellKey, value);
export const getAppShellContext = () =>
  getContext<AppShellContext | undefined>(appShellKey);
export const createNavigationContext = (value: NavigationContext) =>
  setContext(navigationKey, value);
export const getNavigationContext = () =>
  getContext<NavigationContext | undefined>(navigationKey);

export { navigationMotion } from "./ui-shell-motion.js";
