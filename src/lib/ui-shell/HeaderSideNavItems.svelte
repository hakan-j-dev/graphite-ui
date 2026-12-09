<script lang="ts" module>
  export type { HeaderSideNavItemsProps } from "./ui-shell-navigation.js";
</script>

<script lang="ts">
  import type { HeaderSideNavItemsProps } from "./ui-shell-navigation.js";
  let {
    hasDivider = false,
    children,
    class: className,
    ...rest
  }: HeaderSideNavItemsProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<ul
  {...rest}
  data-header-side-nav-items
  class={[
    "cf-header-side-nav-items relative block lg:hidden list-none p-0 m-0 mb-07",
    hasDivider &&
      "after:absolute after:bg-border-subtle after:block-px after:content-[''] after:inline-[calc(100%-2*var(--cds-spacing-05))] after:-inset-be-05 after:inset-s-05",
    className,
  ]}
>
  {@render children?.()}
</ul>
