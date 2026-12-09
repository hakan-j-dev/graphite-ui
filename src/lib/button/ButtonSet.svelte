<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    stacked?: boolean;
    ref?: HTMLDivElement | null;
    children?: Snippet;
  };
  let {
    stacked = false,
    ref = $bindable(null),
    children,
    class: className,
    ...rest
  }: Props = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...rest}
  bind:this={ref}
  data-button-set
  data-stacked={stacked}
  class={[
    "cf-button-set flex **:data-carbon-button:inline-full **:data-carbon-button:max-inline-(--cds-button-set-max-inline-size) [&_[data-carbon-button][data-expressive=true]]:max-inline-(--cds-button-max-inline-size) [&_[data-carbon-button]:focus+[data-carbon-button]]:shadow-inherit",
    stacked
      ? "flex-col [&_[data-carbon-button]:not(:focus)]:shadow-[0_-1px_0_0_var(--cds-button-separator)] [&_[data-carbon-button][data-button-disabled=true]]:shadow-[0_-1px_0_0_var(--cds-layer-selected-disabled)]"
      : "[&_[data-carbon-button]:not(:focus)]:shadow-[-1px_0_0_0_var(--cds-button-separator)] [&_[data-carbon-button][data-button-disabled=true]]:shadow-[-1px_0_0_0_var(--cds-icon-on-color-disabled)] rtl:[&_[data-carbon-button]:not(:focus)]:shadow-[1px_0_0_0_var(--cds-button-separator)]",
    "[&_[data-carbon-button]:first-of-type:not(:focus)]:shadow-inherit [&_[data-carbon-button][data-button-disabled=true]:first-of-type]:shadow-none",
    className,
  ]}
>
  {@render children?.()}
</div>
