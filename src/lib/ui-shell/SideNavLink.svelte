<script lang="ts" module>
  export type { SideNavLinkProps } from "./ui-shell-navigation.js";
</script>

<script lang="ts">
  import NavLink from "./NavLink.svelte";
  import type { SideNavLinkProps } from "./ui-shell-navigation.js";
  let {
    isSelected = false,
    ref = $bindable<HTMLAnchorElement | null>(null),
    ...rest
  }: SideNavLinkProps = $props();
  const attributes = $derived({
    "aria-current": isSelected ? ("page" as const) : undefined,
    ...rest,
  });
</script>

<!-- 승인 서비스와 같은 NavLink 본체에 고정 Svelte 공개 API만 연결한다. -->
<NavLink {...attributes} source isActive={isSelected} bind:ref />
