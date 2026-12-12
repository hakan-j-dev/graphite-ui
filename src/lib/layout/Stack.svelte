<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { SvelteHTMLElements } from "svelte/elements";
  import type { LayoutEvents, SpacingScale } from "./box.js";
  export type StackScale = 0 | SpacingScale;
  type StackBaseProps = LayoutEvents &
    Omit<SvelteHTMLElements["any"], "children"> & {
      gap?: StackScale | string;
      orientation?: "vertical" | "horizontal";
      align?: "start" | "center" | "end" | "stretch" | "baseline";
      justify?:
        | "start"
        | "center"
        | "end"
        | "space-between"
        | "space-around"
        | "space-evenly";
      wrap?: "nowrap" | "wrap" | "wrap-reverse";
      inline?: boolean;
      tag?: keyof HTMLElementTagNameMap;
      ref?: HTMLElement | null;
    };
  type StackSlot = { props: SvelteHTMLElements["any"] & { class: string } };
  export type StackProps = StackBaseProps & {
    as?: boolean;
    children?: Snippet<[StackSlot]>;
  };
</script>

<script lang="ts">
  import {
    boxAlign,
    boxJustify,
    boxScaleClass,
    boxWrap,
    toHTMLElement,
  } from "./box.js";
  let {
    as = false,
    gap = 1,
    orientation = "vertical",
    align = "stretch",
    justify = "start",
    wrap = "nowrap",
    inline = false,
    tag = "div",
    ref = $bindable<HTMLElement | null>(null),
    children,
    class: className,
    style,
    ...attributes
  }: StackProps = $props();
  const elementProps = $derived({
    ...attributes,
    class: [
      className,
      "cf-stack-root",
      inline ? "inline-flex" : "flex",
      orientation === "vertical" ? "flex-col" : "flex-row",
      boxScaleClass("gap", gap),
      align !== "stretch" && boxAlign[align],
      boxJustify[justify],
      wrap !== "nowrap" && boxWrap[wrap],
    ]
      .filter(Boolean)
      .join(" "),
    style:
      [style, typeof gap === "string" && `gap: ${gap}`]
        .filter(Boolean)
        .join("; ") || undefined,
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#if as}
  {@render children?.({ props: elementProps })}
{:else}
  <svelte:element
    this={tag}
    bind:this={() => ref, (element) => (ref = toHTMLElement(element))}
    {...elementProps}>{@render (children as Snippet)?.()}</svelte:element
  >
{/if}
