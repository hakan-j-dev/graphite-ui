<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLOptgroupAttributes } from "svelte/elements";
  let {
    disabled = false,
    label = "Provide label",
    class: className,
    children,
    ...rest
  }: Omit<HTMLOptgroupAttributes, "children" | "label"> & {
    label?: string;
    children?: Snippet;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<optgroup
  {...rest}
  {label}
  {disabled}
  class={[
    "cf-select-optgroup bg-layer-hover text-text-primary disabled:text-text-disabled",
    className,
  ]}
>
  {@render children?.()}
</optgroup>
