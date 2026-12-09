<script lang="ts" module>
  export type { HeaderNavProps } from "./ui-shell-navigation.js";
</script>

<script lang="ts">
  import type { HeaderNavProps } from "./ui-shell-navigation.js";
  let { children, class: className, ...rest }: HeaderNavProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<nav
  {...rest}
  class={[
    "cf-header-nav relative hidden lg:block block-full ps-05 before:absolute before:block before:bg-border-subtle before:block-06 before:inline-px before:content-[''] before:inset-bs-1/2 before:inset-s-0 before:-translate-y-1/2 in-data-carbon-side-nav:block",
    className,
  ]}
>
  <ul role="menubar" class="flex block-full list-none p-0 m-0">
    {@render children?.()}
  </ul>
</nav>
