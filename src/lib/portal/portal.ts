// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 포털의 열린 기간에만 공용 리스너와 관찰자를 연결한다.
export function getScrollableAncestors(node: HTMLElement) {
  const ancestors: HTMLElement[] = [];
  for (let parent = node.parentElement; parent; parent = parent.parentElement) {
    const { overflow, overflowX, overflowY } = getComputedStyle(parent);
    if (/(auto|scroll)/.test(overflow + overflowX + overflowY))
      ancestors.push(parent);
  }
  return ancestors;
}

export function rafThrottle<T extends unknown[]>(
  callback: (...args: T) => void,
) {
  let frame: number | undefined;
  let pending: T | undefined;
  function throttled(...args: T) {
    pending = args;
    if (frame !== undefined) return;
    frame = requestAnimationFrame(() => {
      frame = undefined;
      const latest = pending;
      pending = undefined;
      if (latest) callback(...latest);
    });
  }
  throttled.cancel = () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    pending = undefined;
  };
  return throttled;
}

type ListenerOptions = boolean | AddEventListenerOptions;
type ListenerSpec = {
  type: string;
  handler: (event: Event) => void;
  options?: ListenerOptions;
};
type Consumer = { handler: ListenerSpec["handler"] };
type ListenerPool = {
  type: string;
  options?: ListenerOptions;
  listener: EventListener;
  consumers: Set<Consumer>;
};
const pools = new Map<string, ListenerPool>();
function poolKey(type: string, options?: ListenerOptions) {
  return `${type} ${typeof options === "boolean" ? Number(options) : Number(!!options?.capture)}${typeof options === "object" ? Number(!!options.passive) : 0}${typeof options === "object" ? Number(!!options.once) : 0}`;
}
function registerConsumer(spec: ListenerSpec) {
  const key = poolKey(spec.type, spec.options);
  let pool = pools.get(key);
  if (!pool) {
    const consumers = new Set<Consumer>();
    const listener = (event: Event) => {
      // 전달 중 사라진 소비자는 네이티브 리스너처럼 실행하지 않는다.
      for (const consumer of [...consumers])
        if (consumers.has(consumer)) consumer.handler(event);
    };
    pool = { type: spec.type, options: spec.options, listener, consumers };
    pools.set(key, pool);
    window.addEventListener(spec.type, listener, spec.options);
  }
  const consumer = { handler: spec.handler };
  pool.consumers.add(consumer);
  return { key, pool, consumer };
}
function unregisterConsumer({
  key,
  pool,
  consumer,
}: ReturnType<typeof registerConsumer>) {
  pool.consumers.delete(consumer);
  if (!pool.consumers.size) {
    window.removeEventListener(pool.type, pool.listener, pool.options);
    pools.delete(key);
  }
}
export function addPooledListener<K extends keyof WindowEventMap>(
  type: K,
  handler: (event: WindowEventMap[K]) => void,
  options?: ListenerOptions,
) {
  const entry = registerConsumer({
    type,
    handler: handler as EventListener,
    options,
  });
  return () => unregisterConsumer(entry);
}

export type DismissOptions = {
  enabled?: boolean;
  type?: keyof WindowEventMap | (keyof WindowEventMap)[];
  handler?: (event: Event) => void;
  options?: ListenerOptions;
  listeners?: ListenerSpec[];
};
export function dismiss(_node: Element, options: DismissOptions) {
  function normalize(next: DismissOptions): ListenerSpec[] {
    if (next.listeners) return next.listeners;
    const types = Array.isArray(next.type)
      ? next.type
      : next.type
        ? [next.type]
        : [];
    return next.handler
      ? types.map((type) => ({
          type,
          handler: next.handler!,
          options: next.options,
        }))
      : [];
  }
  let specs = normalize(options);
  let enabled = !!options.enabled;
  let disposed = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let registrations: ReturnType<typeof registerConsumer>[] = [];
  function add() {
    if (typeof window === "undefined" || timer !== undefined) return;
    // 현재 클릭 전파가 끝난 뒤 등록해 외부 트리거로 연 즉시 닫히는 일을 막는다.
    timer = setTimeout(() => {
      timer = undefined;
      if (!disposed && enabled) registrations = specs.map(registerConsumer);
    });
  }
  function remove() {
    registrations.forEach(unregisterConsumer);
    registrations = [];
  }
  if (enabled) add();
  return {
    update(next: DismissOptions) {
      const nextSpecs = normalize(next);
      if (
        enabled &&
        next.enabled &&
        registrations.length === nextSpecs.length &&
        nextSpecs.every(
          (spec, index) =>
            registrations[index]?.key === poolKey(spec.type, spec.options),
        )
      ) {
        nextSpecs.forEach((spec, index) => {
          registrations[index].consumer.handler = spec.handler;
        });
        specs = nextSpecs;
        return;
      }
      remove();
      specs = nextSpecs;
      enabled = !!next.enabled;
      if (enabled) add();
    },
    destroy() {
      disposed = true;
      clearTimeout(timer);
      remove();
    },
  };
}

export function isOutsideClick(
  event: Event,
  elements:
    Element | null | undefined | readonly (Element | null | undefined)[],
) {
  const target = event.target;
  const path = event.composedPath?.() ?? [];
  if (!(target instanceof Node) && !path.length) return false;
  const containers = Array.isArray(elements) ? elements : [elements];
  return containers.every(
    (container) =>
      !container ||
      (!(target instanceof Node && container.contains(target)) &&
        !path.some(
          (node: EventTarget) =>
            node instanceof Node && container.contains(node),
        )),
  );
}

export function observeModalClose(node: HTMLElement, onClose: () => void) {
  const layer = node.closest<HTMLElement>(
    "dialog,[popover],.bx--modal,[data-modal-root]",
  );
  if (!layer) return () => {};
  const close = () => onClose();
  const observer = new MutationObserver(() => {
    if (
      layer instanceof HTMLDialogElement
        ? !layer.open
        : layer.hasAttribute("popover")
          ? !layer.matches(":popover-open")
          : layer.hasAttribute("data-modal-root")
            ? !layer.hasAttribute("data-visible")
            : !layer.classList.contains("is-visible")
    )
      onClose();
  });
  observer.observe(layer, {
    attributes: true,
    attributeFilter: ["open", "class", "data-visible"],
  });
  const toggle = (event: Event) => {
    if ((event as ToggleEvent).newState === "closed") onClose();
  };
  layer.addEventListener("close", close);
  layer.addEventListener("toggle", toggle);
  return () => {
    observer.disconnect();
    layer.removeEventListener("close", close);
    layer.removeEventListener("toggle", toggle);
  };
}
