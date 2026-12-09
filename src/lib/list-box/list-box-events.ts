import { on } from "svelte/events";

type NativeEventMap = Pick<
  HTMLElementEventMap,
  | "click"
  | "keydown"
  | "keyup"
  | "mouseover"
  | "mousedown"
  | "mouseenter"
  | "mouseleave"
  | "focus"
  | "blur"
  | "input"
  | "paste"
>;
export type ListBoxNativeEvents<Element extends HTMLElement> = {
  [Name in keyof NativeEventMap]?:
    | ((
        event: NativeEventMap[Name] & { currentTarget: EventTarget & Element },
      ) => unknown)
    | null;
};

// svelte/events의 on은 자식의 위임 이벤트를 먼저 실행하고 원본의 native 전파 순서를 유지한다.
export function forwardListBoxEvents<Element extends HTMLElement>(
  node: Element,
  initial: ListBoxNativeEvents<Element>,
) {
  let latest = initial;
  const listeners = new Map<keyof NativeEventMap, () => void>();
  const names: (keyof NativeEventMap)[] = [
    "click",
    "keydown",
    "keyup",
    "mouseover",
    "mousedown",
    "mouseenter",
    "mouseleave",
    "focus",
    "blur",
    "input",
    "paste",
  ];
  function update(next: ListBoxNativeEvents<Element>) {
    latest = next;
    for (const name of names) {
      if (next[name] && !listeners.has(name)) {
        listeners.set(
          name,
          on(node, name, (event) => {
            // 등록한 이벤트 이름과 동일한 콜백에 네이티브 이벤트를 전달한다.
            const handler = latest[name] as
              ((event: Event) => unknown) | undefined;
            handler?.(event);
          }),
        );
      } else if (!next[name] && listeners.has(name)) {
        listeners.get(name)?.();
        listeners.delete(name);
      }
    }
  }
  update(initial);
  return {
    update,
    destroy() {
      for (const stop of listeners.values()) stop();
      listeners.clear();
    },
  };
}
