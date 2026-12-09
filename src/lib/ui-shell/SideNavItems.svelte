<script lang="ts" module>
  export type { SideNavItemsProps } from "./side-nav.js";
</script>

<script lang="ts">
  import type { SideNavItemsProps } from "./side-nav.js";
  import SideNavItems from "./SideNavItemsSurface.svelte";
  let { children }: SideNavItemsProps = $props();
</script>

<!-- 고정 Svelte의 기본 슬롯을 승인 서비스와 같은 목록 본체에 연결한다. -->
<SideNavItems>{@render children?.()}</SideNavItems>
