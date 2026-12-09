<script lang="ts">
  import { setContext, untrack, type Snippet } from "svelte";
  import { SvelteMap } from "svelte/reactivity";
  import type { HTMLAttributes } from "svelte/elements";
  import { motion, resolveDuration } from "@carbon/motion";
  import AccordionSkeleton from "./AccordionSkeleton.svelte";
  import {
    accordionContext,
    accordionBase,
    type AccordionAlign,
    type AccordionSize,
    type AccordionType,
    type AccordionContext,
    type AccordionEntry,
  } from "./accordion-context.js";

  type Props = HTMLAttributes<HTMLUListElement> & {
    align?: AccordionAlign;
    size?: AccordionSize;
    flush?: boolean;
    disabled?: boolean;
    skeleton?: boolean;
    type?: AccordionType;
    count?: number;
    open?: boolean;
    children?: Snippet;
  };
  let {
    align = "end",
    size,
    flush = false,
    disabled = false,
    skeleton = false,
    type = "multiple",
    count,
    open,
    children,
    class: className,
    ...rest
  }: Props = $props();

  const entries = new SvelteMap<symbol, AccordionEntry>();
  function notifyOpen(id: symbol) {
    if (type !== "single") return;
    for (const [otherId, entry] of entries) {
      if (otherId !== id && entry.open) entry.close();
    }
  }
  setContext<AccordionContext>(accordionContext, {
    get align() {
      return align;
    },
    get size() {
      return size;
    },
    get flush() {
      return flush && align !== "start";
    },
    get disabled() {
      return disabled;
    },
    register(id, entry) {
      entries.set(id, entry);
      if (entry.open) notifyOpen(id);
      return () => entries.delete(id);
    },
    notifyOpen,
  });

  // 여러 항목을 펼친 상태에서 single로 바꾸면 첫 번째 열린 항목을 남깁니다.
  $effect(() => {
    if (type !== "single") return;
    untrack(() => {
      const first = [...entries].find(([, entry]) => entry.open);
      if (first) notifyOpen(first[0]);
    });
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#if skeleton}
  <AccordionSkeleton
    {...rest}
    {align}
    {size}
    {flush}
    {count}
    {open}
    class={className}
  />
{:else}
  <ul
    {...rest}
    class={[accordionBase, className]}
    data-align={align}
    data-size={size ?? "md"}
    data-flush={(flush && align !== "start") || undefined}
    data-expansion={type}
    style:--cf-accordion-duration={resolveDuration("fast-02")}
    style:--cf-accordion-easing={motion("standard", "productive")}
  >
    {@render children?.()}
  </ul>
{/if}
