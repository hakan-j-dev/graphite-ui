<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  let {
    tag = "div",
    native = true,
    class: className,
    surface = "",
    caret = false,
    caretClass = "",
    customCaret,
    children,
    ref = $bindable<HTMLElement | null>(null),
    style,
  }: {
    tag?: "div" | "span";
    native?: boolean;
    class?: HTMLAttributes<HTMLElement>["class"];
    surface?: string;
    caret?: boolean;
    caretClass?: string;
    customCaret?: Snippet;
    children?: Snippet;
    ref?: HTMLElement | null;
    style?: string;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<!-- 배치와 공개 속성은 각 원본의 root에 두고 표면과 자식 렌더링을 공유한다. -->
<svelte:element
  this={tag}
  bind:this={ref}
  {style}
  class={[
    "cf-popover-contents",
    native &&
      "relative inline-max max-inline-(--cds-popover-svelte-max-width) rounded-02 shadow-(--cds-popover-svelte-shadow) forced-colors:outline forced-colors:outline-1 forced-colors:outline-transparent",
    surface,
    className,
  ]}
>
  {#if caret && native}
    <span
      aria-hidden="true"
      class={[
        "cf-popover-caret-shadow absolute block-(--cds-popover-svelte-caret-size) inline-(--cds-popover-svelte-caret-size) -z-1 shadow-(--cds-popover-svelte-caret-shadow)",
        surface,
        caretClass,
      ]}
    ></span>
    <span
      aria-hidden="true"
      class={[
        "cf-popover-caret absolute block-(--cds-popover-svelte-caret-size) inline-(--cds-popover-svelte-caret-size)",
        surface,
        caretClass,
      ]}
    ></span>
  {/if}
  {@render children?.()}
  {@render customCaret?.()}
</svelte:element>
