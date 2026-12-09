<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  let {
    children,
    ref = $bindable<HTMLElement | undefined>(),
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLElement>, "children"> & {
    children?: Snippet;
    ref?: HTMLElement;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<header
  {...rest}
  bind:this={ref}
  class={[
    "cf-ui-header type-sans fixed z-8000 inset-s-0 inset-e-0 inset-bs-0 flex items-center box-border block-size-lg [border-block-end:1px_solid_var(--cds-border-subtle)] bg-background",
    className,
  ]}
>
  {@render children?.()}
</header>
