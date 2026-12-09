<script lang="ts">
  import type { Component, Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";
  import { resolveDuration } from "@carbon/motion";
  let {
    linkIsActive = false,
    href,
    icon: Icon,
    ref = $bindable<HTMLAnchorElement | null>(null),
    iconChildren,
    class: className,
    style,
    ...attributes
  }: Omit<HTMLAnchorAttributes, "children"> & {
    linkIsActive?: boolean;
    icon?: Component<{ size?: number }>;
    ref?: HTMLAnchorElement | null;
    iconChildren?: Snippet;
  } = $props();
  // 주소는 호출자가 정하며 네이티브 링크 속성과 함께 전달한다.
  const linkAttributes = $derived({
    href,
    rel: attributes.target === "_blank" ? "noopener noreferrer" : undefined,
    ...attributes,
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<a
  {...linkAttributes}
  bind:this={ref}
  data-header-action-active={linkIsActive || undefined}
  class={[
    "cf-header-action-link type-ui-shell-action inline-flex box-border items-center justify-center border border-transparent block-size-lg inline-size-lg p-0 m-0 bg-transparent no-underline text-inherit cursor-pointer outline-none mobile:min-inline-size-lg [transition:background-color_var(--header-action-duration),border-color_var(--header-action-duration)] [@media(any-hover:hover)]:hover:bg-background-hover [&.cf-header-action-link:focus]:border-focus active:bg-background-active data-header-action-active:bg-layer data-header-action-active:border-x-border-subtle data-header-action-active:border-be-transparent data-header-action-active:[&>svg]:fill-icon-primary *:first:mt-0 motion-reduce:transition-none",
    className,
  ]}
  style={"--header-action-duration:" +
    resolveDuration("fast-02") +
    ";" +
    (style ?? "")}
>
  {#if iconChildren}{@render iconChildren()}{:else if Icon}<Icon
      size={20}
    />{/if}
</a>
