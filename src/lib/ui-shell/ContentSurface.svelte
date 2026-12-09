<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  let {
    children,
    tagName = "main",
    ref = $bindable<HTMLElement | undefined>(),
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLElement>, "children"> & {
    children?: Snippet;
    tagName?: keyof HTMLElementTagNameMap;
    ref?: HTMLElement;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<svelte:element
  this={tagName}
  {...rest}
  bind:this={() => ref, (element) => (ref = element as HTMLElement | undefined)}
  class={[
    "cf-ui-shell-content type-sans p-07 text-text-primary min-inline-0 [.cf-ui-header~&]:mbs-size-lg [div:has(.cf-ui-header)~&]:mbs-size-lg",
    className,
  ]}
>
  {@render children?.()}
</svelte:element>
