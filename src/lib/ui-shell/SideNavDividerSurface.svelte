<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  let {
    source = false,
    class: className,
    ...rest
  }: HTMLAttributes<HTMLLIElement> & { source?: boolean } = $props();
</script>

<li
  role={source ? "separator" : undefined}
  {...rest}
  class={[
    "cf-ui-side-nav-divider my-03 mx-05 bg-border-subtle block-px list-none",
    className,
  ]}
>
  {#if !source}<hr class="border-none" />{/if}
</li>
