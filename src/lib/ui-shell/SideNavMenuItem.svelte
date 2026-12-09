<script lang="ts" module>
  export type { SideNavMenuItemProps } from "./ui-shell-navigation.js";
</script>

<script lang="ts">
  import NavLink from "./NavLink.svelte";
  import type { SideNavMenuItemProps } from "./ui-shell-navigation.js";
  let {
    isSelected = false,
    ref = $bindable<HTMLAnchorElement | null>(null),
    ...rest
  }: SideNavMenuItemProps = $props();
  const attributes = $derived({
    "aria-current": isSelected ? ("page" as const) : undefined,
    ...rest,
  });
</script>

<!-- 승인 서비스의 큰 행 선택은 서비스 경로에 남기고 원본 하위 링크를 연결한다. -->
<NavLink {...attributes} source nested isActive={isSelected} bind:ref />
