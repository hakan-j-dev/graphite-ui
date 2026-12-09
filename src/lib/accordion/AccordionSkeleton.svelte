<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import ChevronRight from "carbon-icons-svelte/lib/ChevronRight.svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import { animateSkeleton } from "../skeleton/skeleton.js";
  import {
    accordionBase,
    accordionHeights,
    accordionItemBase,
    accordionFlushItem,
    accordionHeadingBase,
    accordionArrowBase,
    accordionContentBase,
    type AccordionAlign,
    type AccordionSize,
  } from "./accordion-context.js";

  type Props = Omit<HTMLAttributes<HTMLUListElement>, "children"> & {
    count?: number;
    align?: AccordionAlign;
    size?: AccordionSize;
    flush?: boolean;
    open?: boolean;
  };
  let {
    count = 4,
    align = "end",
    size,
    flush = false,
    open = true,
    class: className,
    ...rest
  }: Props = $props();
  const rows = $derived(
    Array.from({ length: Math.max(open ? 1 : 0, count) }, (_, index) => index),
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#snippet bar(width: string, title = false)}
  <p
    aria-hidden="true"
    class={[
      "cf-accordion-skeleton-text pointer-events-none relative block-05 border-0 bg-skeleton-background p-0 shadow-none forced-colors:bg-[CanvasText]",
      title ? "ms-05 mb-0 inline-full" : "mb-03",
      width,
    ]}
  >
    <span
      use:animateSkeleton
      class="absolute inset-s-0 block-full inline-full bg-skeleton-element will-change-[transform-origin,transform,opacity] forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
    ></span>
  </p>
{/snippet}
<ul
  {...rest}
  class={[accordionBase, "cf-accordion-skeleton", className]}
  data-align={align}
  data-size={size ?? "md"}
  data-flush={(flush && align !== "start") || undefined}
  style:--cf-accordion-duration={resolveDuration("fast-02")}
  style:--cf-accordion-easing={motion("standard", "productive")}
>
  {#each rows as index (index)}
    <li
      class={[
        accordionItemBase,
        flush && align !== "start" && accordionFlushItem,
      ]}
    >
      <span
        class={[
          accordionHeadingBase,
          accordionHeights[size ?? "md"],
          "cursor-default",
          align === "start"
            ? "flex-row rtl:ps-05 rtl:pe-0"
            : "flex-row-reverse",
        ]}
      >
        <ChevronRight
          size={16}
          aria-hidden="true"
          class={[
            accordionArrowBase,
            "pointer-events-none",
            open && index === 0 ? "-rotate-90" : "rotate-90",
            align === "start" ? "mt-01 ms-05" : "ms-05",
          ]}
        />
        {@render bar("inline-full", true)}
      </span>
      {#if open && index === 0}
        <div class="pt-03 pb-06">
          <div class={[accordionContentBase, align === "start" && "ms-07"]}>
            {@render bar("inline-9/10")}
            {@render bar("inline-4/5")}
            {@render bar("inline-[95%]")}
          </div>
        </div>
      {/if}
    </li>
  {/each}
</ul>
