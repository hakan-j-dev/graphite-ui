<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { createNavigationContext, getNavigationContext } from "./context.js";
  let {
    children,
    isSideNavExpanded,
    class: className,
    ...rest
  }: HTMLAttributes<HTMLUListElement> & {
    children?: Snippet;
    isSideNavExpanded?: boolean;
  } = $props();
  const parent = getNavigationContext();
  createNavigationContext({
    expanded: () => isSideNavExpanded ?? parent?.expanded() ?? true,
  });
</script>

<ul
  {...rest}
  class={[
    "cf-ui-side-nav-items overflow-y-auto flex-1 m-0 px-0 pb-0 pt-05 list-none",
    className,
  ]}
>
  {@render children?.()}
</ul>
