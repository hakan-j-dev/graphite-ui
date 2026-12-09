<script lang="ts" module>
  export type { TagSetProps } from "./tag.js";
  export type {
    TagSetItem,
    TagSetContext as CarbonTagSetContext,
  } from "./tag-context.js";
</script>

<script lang="ts">
  import { onMount, setContext, tick, untrack } from "svelte";
  import { writable } from "svelte/store";
  import TagSetOverflow from "./TagSetOverflow.svelte";
  import type { TagSetContext, TagSetItem } from "./tag-context.js";
  import { getVisibleTagCount, type TagSetProps } from "./tag.js";
  import { rafThrottle } from "../portal/portal.js";

  let {
    align = "start",
    overflowAlign = "center",
    overflowDirection = "bottom",
    maxVisible,
    multiline = false,
    measurementOffset = 0,
    containingElement,
    size,
    gap = 3,
    children,
    overflowTooltip,
    onclickOverflow,
    oncloseTag,
    onoverflowChange,
    class: className,
    ...rest
  }: TagSetProps = $props();
  const items = writable<TagSetItem[]>([]);
  const overflowIds = writable(new Set<string>());
  const sharedSize = writable<TagSetProps["size"]>(untrack(() => size));
  $effect(() => sharedSize.set(size));

  // 등록·해제·갱신을 같은 microtask 큐에 모아 아직 등록 전인 항목을 잃지 않는다.
  const BEFORE_IN_DOM = -1;
  const AFTER_IN_DOM = 1;
  let pending: ((items: TagSetItem[]) => TagSetItem[])[] = [];
  let scheduled = false;
  function updateItems(callback: (items: TagSetItem[]) => TagSetItem[]) {
    pending.push(callback);
    if (scheduled) return;
    scheduled = true;
    void Promise.resolve().then(() => {
      scheduled = false;
      const operations = pending;
      pending = [];
      items.update((current) =>
        operations.reduce((value, operation) => operation(value), current),
      );
    });
  }
  setContext<TagSetContext>("carbon:TagSet", {
    items,
    overflowIds,
    size: sharedSize,
    register: (item) =>
      updateItems((current) =>
        current.some((existing) => existing.id === item.id)
          ? current
          : [...current, item].sort((a, b) => {
              if (!a.node || !b.node) return 0;
              const position = a.node.compareDocumentPosition(b.node);
              if (position & Node.DOCUMENT_POSITION_FOLLOWING)
                return BEFORE_IN_DOM;
              if (position & Node.DOCUMENT_POSITION_PRECEDING)
                return AFTER_IN_DOM;
              return 0;
            }),
      ),
    unregister: (id) =>
      updateItems((current) => current.filter((item) => item.id !== id)),
    update: (id, patch) =>
      updateItems((current) =>
        current.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      ),
    notifyClose: (id) => {
      const item = $items.find((item) => item.id === id);
      if (item)
        oncloseTag?.(
          new CustomEvent("close:tag", {
            detail: { tag: item, index: $items.indexOf(item) },
          }),
        );
    },
  });
  let wrapperRef: HTMLDivElement | null = $state(null);
  let overflowTriggerRef: HTMLSpanElement | null = $state(null);
  let visibleCount = $state(0);
  const overflowTags = $derived($items.slice(visibleCount));
  const overflowCount = $derived(overflowTags.length);
  const overflowTooltipText = $derived(
    overflowTags.map((tag) => tag.label).join(", "),
  );
  const gaps: Record<number, string> = {
    0: "gap-0",
    1: "gap-01",
    2: "gap-02",
    3: "gap-03",
    4: "gap-04",
    5: "gap-05",
    6: "gap-06",
    7: "gap-07",
    8: "gap-08",
    9: "gap-09",
    10: "gap-10",
    11: "gap-11",
    12: "gap-12",
    13: "gap-13",
  };
  function measure() {
    if (multiline)
      visibleCount =
        maxVisible == null
          ? $items.length
          : Math.min($items.length, maxVisible);
    else {
      const measureRoot = containingElement || wrapperRef;
      if (!measureRoot) return;
      visibleCount = getVisibleTagCount({
        tagWidths: $items.map((item) => item.node?.offsetWidth ?? 0),
        availableWidth: Math.max(
          0,
          measureRoot.offsetWidth - measurementOffset,
        ),
        overflowWidth: overflowTriggerRef?.offsetWidth ?? 0,
        maxVisible,
      });
    }
    overflowIds.set(new Set($items.slice(visibleCount).map((item) => item.id)));
  }
  onMount(() => {
    measure();
    const throttled = rafThrottle(measure);
    const observer = new ResizeObserver(throttled);
    if (wrapperRef) observer.observe(wrapperRef);
    if (containingElement) observer.observe(containingElement);
    return () => {
      observer.disconnect();
      throttled.cancel();
    };
  });
  $effect(() => {
    void $items;
    void maxVisible;
    void multiline;
    if (wrapperRef) void tick().then(measure);
  });
  let previousOverflowCount = 0;
  $effect(() => {
    if (overflowCount !== previousOverflowCount) {
      const count = overflowCount;
      previousOverflowCount = count;
      void tick().then(() =>
        onoverflowChange?.(
          new CustomEvent("overflow:change", { detail: { count } }),
        ),
      );
    }
  });
</script>

<!-- Copyright IBM Corp. 2026. Apache-2.0: LICENSE -->
<div
  bind:this={wrapperRef}
  {...rest}
  class={["cf-tag-set relative max-inline-full", className]}
>
  <div
    class={[
      "cf-tag-set-space flex min-inline-0 items-center *:shrink-0 [&_.cf-tag]:m-0 **:data-[overflow=true]:invisible **:data-[overflow=true]:pointer-events-none **:data-[overflow=true]:absolute",
      multiline ? "flex-wrap" : "flex-nowrap",
      align === "start"
        ? "justify-start"
        : align === "center"
          ? "justify-center"
          : "justify-end",
      typeof gap === "number" && gaps[gap],
    ]}
    style:gap={typeof gap === "string" ? gap : undefined}
  >
    {@render children?.()}
    <TagSetOverflow
      bind:triggerRef={overflowTriggerRef}
      count={overflowCount}
      tags={overflowTags}
      {overflowAlign}
      {overflowDirection}
      {size}
      ontrigger={() =>
        onclickOverflow?.(
          new CustomEvent("click:overflow", {
            detail: { count: overflowCount },
          }),
        )}
    >
      {#snippet tooltip({ tags, count })}
        {#if overflowTooltip}{@render overflowTooltip({
            tags,
            count,
          })}{:else}{overflowTooltipText}{/if}
      {/snippet}
    </TagSetOverflow>
  </div>
</div>
