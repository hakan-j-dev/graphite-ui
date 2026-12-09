<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  let {
    children,
    class: className,
    ...rest
  }: HTMLAttributes<HTMLDivElement> & { children?: Snippet } = $props();
</script>

<div
  {...rest}
  class={[
    "cf-ui-header-utilities flex flex-1 justify-end block-full",
    className,
  ]}
>
  {@render children?.()}
</div>
