<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type ToggletipFooterProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & { children?: Snippet };
</script>

<script lang="ts">
  let { children, class: className, ...rest }: ToggletipFooterProps = $props();
</script>

<div
  {...rest}
  class={[
    "cf-toggletip-actions flex items-center justify-between gap-x-05",
    className,
  ]}
>
  {@render children?.()}
</div>
