<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";
  let {
    href,
    isSelected = false,
    ref = $bindable<HTMLAnchorElement | null>(null),
    children,
    class: className,
    ...attributes
  }: Omit<HTMLAnchorAttributes, "children"> & {
    isSelected?: boolean;
    ref?: HTMLAnchorElement | null;
    children?: Snippet;
  } = $props();
  // 주소는 호출자가 정하며 네이티브 링크 속성과 함께 전달한다.
  const linkAttributes = $derived({
    href,
    rel: attributes.target === "_blank" ? "noopener noreferrer" : undefined,
    ...attributes,
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<li class="cf-header-panel-item block-07 inline-full first:mt-05">
  <a
    aria-current={isSelected ? "page" : undefined}
    {...linkAttributes}
    bind:this={ref}
    class={[
      "cf-header-panel-link type-heading-compact-01 block box-border block-07 px-05 py-(--cds-header-panel-link-padding-block) no-underline outline-2 -outline-offset-2 outline-transparent focus:outline-focus active:bg-layer-active active:text-text-primary",
      isSelected
        ? "bg-layer-selected text-text-primary"
        : "text-text-secondary [@media(any-hover:hover)]:hover:bg-layer-hover [@media(any-hover:hover)]:hover:text-text-primary [@media(any-hover:hover)]:hover:cursor-pointer",
      className,
    ]}>{@render children?.()}</a
  >
</li>
